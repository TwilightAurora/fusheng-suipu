(function () {
  "use strict";

  const POETS = Array.isArray(window.POETS_DATA) ? window.POETS_DATA.slice() : [];
  const TOTAL_POETS = POETS.length;
  const MIN_POET_AGE = POETS.reduce((min, p) => Math.min(min, p.age), Infinity);
  const MAX_POET_AGE = POETS.reduce((max, p) => Math.max(max, p.age), -Infinity);

  const FEMALE_POET_IDS = new Set(["li-qingzhao", "yu-xuanji"]);

  const STORAGE_KEYS = {
    theme: "fusheng_suipu_theme",
    tone: "fusheng_suipu_tone"
  };

  const state = {
    userAge: null,
    theme: "xuan",       // "xuan" | "ink-gold"
    sortBy: "age",       // "age" | "chronology"
    tone: "humorous",    // "humorous" | "classical" | "gamified"
    expandedIds: new Set(),
    debugOpen: false,
    debugSealHidden: false
  };

  // DOM 缓存
  const dom = {
    html: document.documentElement,
    siteTitle: document.getElementById("site-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    ageForm: document.getElementById("age-form"),
    ageInput: document.getElementById("age-input"),
    ageSubmit: document.getElementById("age-submit"),
    ageClear: document.getElementById("age-clear"),
    ageError: document.getElementById("age-error"),
    themeToggle: document.getElementById("theme-toggle"),
    sortButtons: document.querySelectorAll("[data-sort]"),
    resultOverview: document.getElementById("result-overview"),
    summaryCard: document.getElementById("summary-card"),
    waystationCard: document.getElementById("waystation-card"),
    timelineHeading: document.getElementById("timeline-heading"),
    timelineList: document.getElementById("timeline-list"),
    toggleAllCards: document.getElementById("toggle-all-cards"),
    blurFe: document.getElementById("unroll-blur-fe"),
    motionVeil: document.getElementById("motion-veil"),
    debugToggle: document.getElementById("debug-toggle"),
    debugDrawer: document.getElementById("debug-drawer"),
    debugClose: document.getElementById("debug-close"),
    debugToneBtns: document.querySelectorAll("[data-tone-opt]"),
    debugThemeBtns: document.querySelectorAll("[data-theme-opt]"),
    debugSortBtns: document.querySelectorAll("[data-sort-opt]"),
    debugAgeSlider: document.getElementById("debug-age-slider"),
    debugAgeValue: document.getElementById("debug-age-value"),
    debugJumpDivider: document.getElementById("debug-jump-divider"),
    debugResetAge: document.getElementById("debug-reset-age"),
    debugHideSeal: document.getElementById("debug-hide-seal"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  let titleClickCount = 0;
  let titleClickTimer = null;
  let motionRafId = null;
  let blurredNodes = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // file:// 隐私模式可能禁写 localStorage，忽略即可
    }
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.remove("is-hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add("is-hidden");
    }, 3200);
  }

  function getPronoun(poet) {
    return FEMALE_POET_IDS.has(poet.id) ? "她" : "他";
  }

  function joinNames(poets) {
    return poets.map((p) => p.name).join("、");
  }

  /**
   * 从已超越诗人中挑选最多 3 位最具代表性的名家姓名（用于去量化人文表达）
   */
  function pickRepresentativeNames(outlived, maxCount) {
    const limit = maxCount || 3;
    if (!outlived || outlived.length === 0) return "";
    if (outlived.length <= limit) return joinNames(outlived);

    const priorityIds = [
      "li-bai", "su-shi", "du-fu", "li-qingzhao", "xin-qiji", "yue-fei",
      "li-yu", "wang-bo", "li-he", "nalan-xingde", "bai-juyi", "lu-you",
      "tao-yuanming", "du-mu", "tang-yin", "liu-guo"
    ];
    const picked = [];
    const seen = new Set();

    function add(p) {
      if (!p || seen.has(p.id) || picked.length >= limit) return;
      seen.add(p.id);
      picked.push(p);
    }

    // 优先纳入最近刚越过的一位，再补充国民代表大家
    add(outlived[outlived.length - 1]);
    for (let i = 0; i < priorityIds.length && picked.length < limit; i += 1) {
      const found = outlived.find((p) => p.id === priorityIds[i]);
      if (found) add(found);
    }
    for (let i = outlived.length - 2; i >= 0 && picked.length < limit; i -= 1) {
      add(outlived[i]);
    }
    picked.sort((a, b) => a.age - b.age || a.chronologyYear - b.chronologyYear);
    return joinNames(picked);
  }

  function getGamifiedRank(age) {
    if (age < 16) return { title: "鲜衣怒马 · 少年初行", tier: "新手启程" };
    if (age < 26) return { title: "铁骨少年 · 逾越存古", tier: "少年破阵" };
    if (age <= 29) return { title: "破晓惊鸿 · 越过诗鬼", tier: "初唐破阵" };
    if (age <= 39) return { title: "风露中宵 · 胜却容若", tier: "而立之阶" };
    if (age <= 49) return { title: "不惑风流 · 笑看晚唐", tier: "中流砥柱" };
    if (age <= 59) return { title: "知命听雨 · 逾越诗圣", tier: "半百宗师" };
    if (age <= 69) return { title: "花甲旷达 · 比肩仙坡", tier: "盛唐宋韵" };
    if (age <= 79) return { title: "古稀晚霞 · 共醉香山", tier: "长青名宿" };
    if (age <= 88) return { title: "耄耋松柏 · 放翁同寿", tier: "殿堂元老" };
    return { title: "天不老 · 词坛无双寿星", tier: "满级通关" };
  }

  /**
   * 计算用户输入年龄与全部 54 位诗人的比较结果及「当下岁月中继站」
   */
  function computeComparison(userAge) {
    const byAge = POETS.slice().sort((a, b) => a.age - b.age || a.chronologyYear - b.chronologyYear);
    const outlived = byAge.filter((p) => p.age < userAge);
    const sameAge = byAge.filter((p) => p.age === userAge);
    const ahead = byAge.filter((p) => p.age > userAge);

    const lastOutlivedAge = outlived.length ? outlived[outlived.length - 1].age : null;
    const justOutlived = lastOutlivedAge !== null
      ? outlived.filter((p) => p.age === lastOutlivedAge)
      : [];

    const nextTargetAge = ahead.length ? ahead[0].age : null;
    const nextTargets = nextTargetAge !== null
      ? ahead.filter((p) => p.age === nextTargetAge)
      : [];

    const recentGroup = sameAge.length ? sameAge : justOutlived;

    // 决定「当下岁月中继站」置顶共鸣诗人
    let featuredPoet = null;
    let featuredRelation = "ahead"; // "same" | "just-outlived" | "next" | "all-cleared"

    if (sameAge.length > 0) {
      featuredPoet = sameAge[0];
      featuredRelation = "same";
    } else if (userAge < MIN_POET_AGE) {
      featuredPoet = nextTargets[0];
      featuredRelation = "next";
    } else if (userAge > MAX_POET_AGE) {
      featuredPoet = justOutlived[justOutlived.length - 1];
      featuredRelation = "all-cleared";
    } else {
      const distBack = userAge - justOutlived[0].age;
      const distForward = nextTargets[0].age - userAge;
      if (distBack <= distForward) {
        featuredPoet = justOutlived[justOutlived.length - 1];
        featuredRelation = "just-outlived";
      } else {
        featuredPoet = nextTargets[0];
        featuredRelation = "next";
      }
    }

    return {
      userAge,
      outlived,
      sameAge,
      ahead,
      justOutlived,
      recentGroup,
      nextTargets,
      featuredPoet,
      featuredRelation
    };
  }

  /**
   * 三种文案与卡片气质的完整配置
   */
  const TONE_COPY = {
    humorous: {
      heroSubtitle: "展卷观岁 · 看看你已“活赢”了哪些千古诗词大家",
      placeholder: "输入芳龄",
      submitText: "展卷比岁",
      clearText: "重览全谱",
      stampOutlived: "已活赢",
      stampSame: "恰逢同龄",
      compactStatusText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `已活赢 +${diff}年`;
        if (diff === 0) return "恰逢同龄";
        return `差 ${Math.abs(diff)} 年`;
      },
      deltaText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `替${getPronoun(poet)}多看人间 +${diff} 年春色`;
        if (diff === 0) return "恰逢同龄 · 岁在今朝";
        return `距追平还差 ${Math.abs(diff)} 年`;
      },
      summary(cmp) {
        const { userAge, outlived, sameAge, justOutlived, nextTargets } = cmp;
        const kicker = `你的岁月坐标 · ${userAge} 岁`;

        if (userAge < MIN_POET_AGE) {
          const gap = MIN_POET_AGE - userAge;
          return {
            kicker,
            headline: `正值韶华 <span class="num-accent">${userAge}</span> 岁，大好春光尽在前方`,
            commentary: `连谱中最年少的${joinNames(nextTargets)}（${MIN_POET_AGE} 岁）都还在你前方——别急着叹老，先替古人把眼前的春风好好挥霍，距追平尚余 ${gap} 年。`
          };
        }

        if (userAge > MAX_POET_AGE) {
          const extra = userAge - MAX_POET_AGE;
          return {
            kicker,
            headline: `松柏高寿 <span class="num-accent">${userAge}</span> 岁 · 连词坛寿星张先亦已越过`,
            commentary: `从早逝的少年英才，到八十五岁陆游、八十八岁张先，皆已被你留在身后（领先张先 ${extra} 年）。诗才或许难再，但你早已替他们多看尽了人间四月天。`
          };
        }

        const repNames = pickRepresentativeNames(outlived, 3);
        const headline = sameAge.length
          ? `行至 <span class="num-accent">${userAge}</span> 岁 · 恰与${joinNames(sameAge)}同龄${repNames ? `，已活赢${repNames}` : ""}`
          : `行至 <span class="num-accent">${userAge}</span> 岁 · 已把${repNames}留在身后`;

        const sameText = sameAge.length
          ? `今年恰好与${joinNames(sameAge)}（${userAge} 岁）站在同一人生刻度上，`
          : `刚刚超过${joinNames(justOutlived)}（${justOutlived[0].age} 岁），`;
        const nextText = nextTargets.length
          ? `距离追平下一位${joinNames(nextTargets)}（${nextTargets[0].age} 岁）还差 ${nextTargets[0].age - userAge} 年。`
          : `已站在卷末最高龄的同寿之境。`;

        return {
          kicker,
          headline,
          commentary: `${sameText}${nextText} 写不出《滕王阁序》或《将进酒》没关系，至少生命的长度上，你已替这些早早谢幕的风流人物，多领略了人间的风月与晴雨。`
        };
      },
      divider(cmp) {
        const { userAge, sameAge, justOutlived, nextTargets } = cmp;
        if (userAge < MIN_POET_AGE) {
          return {
            title: `今岁所在 · ${userAge} 岁`,
            sub: `距谱中最年少的${joinNames(nextTargets)}（${MIN_POET_AGE} 岁）还有 ${MIN_POET_AGE - userAge} 年大好青春`
          };
        }
        if (userAge > MAX_POET_AGE) {
          return {
            title: `今岁所在 · ${userAge} 岁`,
            sub: `连卷末高寿的张先（${MAX_POET_AGE} 岁）亦已越过 ${userAge - MAX_POET_AGE} 年 · 松柏常青`
          };
        }
        const lead = sameAge.length
          ? `恰与 ${joinNames(sameAge)} 同龄${justOutlived.length ? ` · 刚越过 ${joinNames(justOutlived)}` : ""}`
          : `刚把 ${joinNames(justOutlived)}（${justOutlived[0].age} 岁）留在身后`;
        const tail = nextTargets.length
          ? ` · 距 ${joinNames(nextTargets)}（${nextTargets[0].age} 岁）还差 ${nextTargets[0].age - userAge} 年`
          : "";
        return {
          title: `今岁所在 · ${userAge} 岁`,
          sub: `${lead}${tail}`
        };
      },
      waystationTag(cmp) {
        const { featuredPoet, featuredRelation, userAge } = cmp;
        if (featuredRelation === "same") return `恰逢同龄 · 与${featuredPoet.name}共此一岁`;
        if (featuredRelation === "all-cleared") return `越尽群峰 · 致敬寿星${featuredPoet.name}`;
        if (featuredRelation === "just-outlived") {
          return `最近回望 · 已胜${featuredPoet.name} ${userAge - featuredPoet.age} 年`;
        }
        return `前方灯塔 · 距${featuredPoet.name}尚余 ${featuredPoet.age - userAge} 年`;
      }
    },

    classical: {
      heroSubtitle: "俯仰古今 · 以己之春秋，照见历代诗家寿数",
      placeholder: "请赐贵庚",
      submitText: "展卷观岁",
      clearText: "复览全卷",
      stampOutlived: "寿越古贤",
      stampSame: "春秋正同",
      compactStatusText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `寿越 +${diff}载`;
        if (diff === 0) return "春秋正同";
        return `尚少 ${Math.abs(diff)} 载`;
      },
      deltaText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `年齿长其 ${diff} 载`;
        if (diff === 0) return "岁在今朝 · 春秋正同";
        return `尚少其 ${Math.abs(diff)} 载`;
      },
      summary(cmp) {
        const { userAge, outlived, sameAge, justOutlived, nextTargets } = cmp;
        const kicker = `今岁春秋 · ${userAge} 载`;

        if (userAge < MIN_POET_AGE) {
          return {
            kicker,
            headline: `芳华方盛 · 春秋 <span class="num-accent">${userAge}</span> 载`,
            commentary: `去卷首${joinNames(nextTargets)}之寿尚余 ${MIN_POET_AGE - userAge} 载。盛年不重来，一日难再晨，大好韶光皆在君前。`
          };
        }

        if (userAge > MAX_POET_AGE) {
          return {
            kicker,
            headline: `寿登耄耋 · 春秋 <span class="num-accent">${userAge}</span> 载`,
            commentary: `自少年英才至放翁、子野之高寿，卷中诸贤年齿皆已越过。松鹤延年，福泽绵长，愿君安享清欢。`
          };
        }

        const repNames = pickRepresentativeNames(outlived, 3);
        const headline = sameAge.length
          ? `春秋 <span class="num-accent">${userAge}</span> 载 · 今岁恰与${joinNames(sameAge)}同齿`
          : `春秋 <span class="num-accent">${userAge}</span> 载 · 年齿既逾${repNames}`;

        const sameClause = sameAge.length
          ? `今岁恰与${joinNames(sameAge)}同齿，`
          : `近逾${joinNames(justOutlived)}之寿，`;
        const nextClause = nextTargets.length
          ? `距${joinNames(nextTargets)}之年尚隔 ${nextTargets[0].age - userAge} 载。`
          : `已齐卷末高寿之列。`;

        return {
          kicker,
          headline,
          commentary: `${sameClause}${nextClause} 浮生若梦，光阴百代过客，展卷读古人遗韵，益觉眼前光景之可珍。`
        };
      },
      divider(cmp) {
        const { userAge, sameAge, justOutlived, nextTargets } = cmp;
        if (userAge < MIN_POET_AGE) {
          return {
            title: `今岁所在 · ${userAge} 岁`,
            sub: `卷中诸贤皆在前方，距${joinNames(nextTargets)}尚余 ${MIN_POET_AGE - userAge} 载`
          };
        }
        if (userAge > MAX_POET_AGE) {
          return {
            title: `今岁所在 · ${userAge} 岁`,
            sub: `既逾张先八十八岁之寿 · 松鹤长春，福泽绵长`
          };
        }
        const lead = sameAge.length
          ? `今岁与${joinNames(sameAge)}同齿`
          : `近逾${joinNames(justOutlived)}（${justOutlived[0].age} 岁）`;
        const tail = nextTargets.length
          ? ` · 距${joinNames(nextTargets)}尚隔 ${nextTargets[0].age - userAge} 载`
          : "";
        return {
          title: `今岁所在 · ${userAge} 岁`,
          sub: `${lead}${tail}`
        };
      },
      waystationTag(cmp) {
        const { featuredPoet, featuredRelation, userAge } = cmp;
        if (featuredRelation === "same") return `岁在今朝 · 与${featuredPoet.name}同齿`;
        if (featuredRelation === "all-cleared") return `松鹤延年 · 遥致${featuredPoet.name}`;
        if (featuredRelation === "just-outlived") {
          return `回望近贤 · 既越${featuredPoet.name} ${userAge - featuredPoet.age} 载`;
        }
        return `前贤在望 · 距${featuredPoet.name} ${featuredPoet.age - userAge} 载`;
      }
    },

    gamified: {
      heroSubtitle: "千古诗坛生存挑战 · 输入当前等级，开启你的岁月长河之旅",
      placeholder: "输入 Lv",
      submitText: "生成战报",
      clearText: "重置挑战",
      stampOutlived: "已通关",
      stampSame: "同级对决",
      compactStatusText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `已通关 +${diff}`;
        if (diff === 0) return "同级对决";
        return `差 ${Math.abs(diff)} 级`;
      },
      deltaText(poet, userAge) {
        const diff = userAge - poet.age;
        if (diff > 0) return `Lv.${poet.age} 已越过（领先 +${diff} 级）`;
        if (diff === 0) return `Lv.${poet.age} 狭路相逢 · 同级对决`;
        return `Lv.${poet.age} 守关者 · 尚差 ${Math.abs(diff)} 级`;
      },
      summary(cmp) {
        const { userAge, outlived, sameAge, nextTargets } = cmp;
        const rank = getGamifiedRank(userAge);
        const kicker = `战报结算 · 玩家 Lv.${userAge} [${rank.tier}]`;

        if (userAge < MIN_POET_AGE) {
          return {
            kicker,
            headline: `新手村蓄力中 · 当前 <span class="num-accent">Lv.${userAge}</span>`,
            commentary: `距离首道关卡【${joinNames(nextTargets)} (Lv.${MIN_POET_AGE})】还差 ${MIN_POET_AGE - userAge} 级，青春血条满格，继续稳步升级！`
          };
        }

        if (userAge > MAX_POET_AGE) {
          return {
            kicker,
            headline: `无双寿星 · 当前 <span class="num-accent">Lv.${userAge}</span>`,
            commentary: `连卷末终极 BOSS【张三影·张先 (Lv.${MAX_POET_AGE})】都已领先 +${userAge - MAX_POET_AGE} 级！达成历史级长青传奇成就！`
          };
        }

        const repNames = pickRepresentativeNames(outlived, 3);
        const headline = sameAge.length
          ? `当前 <span class="num-accent">Lv.${userAge}</span> · 正与${joinNames(sameAge)}同级对决`
          : `当前 <span class="num-accent">Lv.${userAge}</span> · 已越过${repNames}之境`;

        const sameCue = sameAge.length
          ? `当前正与【${joinNames(sameAge)} (Lv.${userAge})】狭路相逢，`
          : "";
        const bossCue = nextTargets.length
          ? `下一位守关 BOSS 为【${joinNames(nextTargets)} (Lv.${nextTargets[0].age})】，还需提升 ${nextTargets[0].age - userAge} 级！`
          : `已与卷末终极守关 BOSS 齐平！`;

        return {
          kicker,
          headline,
          commentary: `${sameCue}${bossCue} 持续保持好心情与健康作息，向陆游（Lv.85）与张先（Lv.88）发起冲击！`
        };
      },
      divider(cmp) {
        const { userAge, sameAge, justOutlived, nextTargets } = cmp;
        const rank = getGamifiedRank(userAge);
        if (userAge < MIN_POET_AGE) {
          return {
            title: `今岁坐标 · Lv.${userAge}（${rank.title}）`,
            sub: `首道关卡【${joinNames(nextTargets)} Lv.${MIN_POET_AGE}】就在前方 +${MIN_POET_AGE - userAge} 级`
          };
        }
        if (userAge > MAX_POET_AGE) {
          return {
            title: `今岁坐标 · Lv.${userAge}（${rank.title}）`,
            sub: `已超越卷末 BOSS 张先 (Lv.${MAX_POET_AGE}) +${userAge - MAX_POET_AGE} 级`
          };
        }
        const lead = sameAge.length
          ? `同级对决：${joinNames(sameAge)}`
          : `最近越过：${joinNames(justOutlived)} (Lv.${justOutlived[0].age})`;
        const tail = nextTargets.length
          ? ` · 下一关：${joinNames(nextTargets)} (Lv.${nextTargets[0].age})`
          : "";
        return {
          title: `今岁坐标 · Lv.${userAge}（${rank.title}）`,
          sub: `${lead}${tail}`
        };
      },
      waystationTag(cmp) {
        const { featuredPoet, featuredRelation, userAge } = cmp;
        if (featuredRelation === "same") return `BOSS 同级遭遇 · Lv.${featuredPoet.age} ${featuredPoet.name}`;
        if (featuredRelation === "all-cleared") return `终极成就 · 已超越 Lv.${featuredPoet.age} ${featuredPoet.name}`;
        if (featuredRelation === "just-outlived") {
          return `最近首杀 · 超越 ${featuredPoet.name} +${userAge - featuredPoet.age} 级`;
        }
        return `下一目标 · 距 ${featuredPoet.name} 差 ${featuredPoet.age - userAge} 级`;
      }
    }
  };

  function syncToggleAllBtn() {
    if (!dom.toggleAllCards) return;
    const allOpen = state.expandedIds.size >= TOTAL_POETS && TOTAL_POETS > 0;
    dom.toggleAllCards.textContent = allOpen ? "全部收起" : "全部展开";
    dom.toggleAllCards.setAttribute("aria-pressed", String(allOpen));
  }

  /**
   * 同步外观属性与控件选中态
   */
  function syncChromeUI() {
    dom.html.setAttribute("data-theme", state.theme);
    dom.html.setAttribute("data-tone", state.tone);

    // 主题按钮文案
    const themeIcon = dom.themeToggle.querySelector(".theme-icon");
    const themeLabel = dom.themeToggle.querySelector(".theme-label");
    if (state.theme === "xuan") {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "昼 · 宣纸";
    } else {
      themeIcon.textContent = "☾";
      themeLabel.textContent = "夜 · 墨金";
    }

    // 顶部排序按钮
    dom.sortButtons.forEach((btn) => {
      const active = btn.dataset.sort === state.sortBy;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // 文案气质更新 Hero 区域
    const copy = TONE_COPY[state.tone];
    dom.heroSubtitle.textContent = copy.heroSubtitle;
    dom.ageInput.placeholder = copy.placeholder;
    dom.ageSubmit.textContent = copy.submitText;
    dom.ageClear.textContent = copy.clearText;
    dom.ageClear.classList.toggle("is-hidden", state.userAge === null);

    // 时间轴副标题与排序标记
    dom.timelineHeading.textContent =
      state.sortBy === "age"
        ? "生命刻度轴 · 十六岁至八十八岁"
        : "历史朝代轴 · 先秦战国至有清一代";
    dom.timelineList.setAttribute("data-sort-mode", state.sortBy);

    syncToggleAllBtn();

    // Debug 抽屉同步
    dom.debugDrawer.classList.toggle("is-hidden", !state.debugOpen);
    dom.debugToggle.setAttribute("aria-expanded", String(state.debugOpen));
    dom.debugToggle.classList.toggle("is-hidden", state.debugSealHidden);

    dom.debugToneBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.toneOpt === state.tone);
    });
    dom.debugThemeBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeOpt === state.theme);
    });
    dom.debugSortBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sortOpt === state.sortBy);
    });

    if (state.userAge !== null) {
      dom.debugAgeValue.textContent = `${state.userAge} 岁`;
      const clamped = Math.max(12, Math.min(95, state.userAge));
      dom.debugAgeSlider.value = String(clamped);
    } else {
      dom.debugAgeValue.textContent = "未设定";
    }
  }

  /**
   * 渲染顶部战报总览 & 「当下岁月中继站」置顶共鸣卡
   */
  function renderOverview(cmp) {
    if (!cmp) {
      dom.resultOverview.classList.add("is-hidden");
      dom.summaryCard.innerHTML = "";
      dom.waystationCard.innerHTML = "";
      return;
    }

    dom.resultOverview.classList.remove("is-hidden");

    const copy = TONE_COPY[state.tone];
    const summaryData = copy.summary(cmp);
    const rank = getGamifiedRank(cmp.userAge);

    const ageSpanPct = Math.max(
      4,
      Math.min(100, Math.round(((cmp.userAge - MIN_POET_AGE) / (MAX_POET_AGE - MIN_POET_AGE)) * 100))
    );

    const gamifiedExtra =
      state.tone === "gamified"
        ? `
          <div class="gamified-panel">
            <div class="gamified-rank-row">
              <span class="rank-badge">称号 · ${escapeHtml(rank.title)}</span>
              <span class="rank-xp-text">生命刻度 Lv.${cmp.userAge}（卷中 Lv.${MIN_POET_AGE} – Lv.${MAX_POET_AGE}）</span>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${ageSpanPct}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill" style="width: ${ageSpanPct}%"></div>
            </div>
          </div>
        `
        : "";

    const jumpBtnHtml = `<button type="button" class="jump-divider-btn" id="jump-to-divider">定位至「今岁所在」坐标 ↓</button>`;

    dom.summaryCard.innerHTML = `
      <div class="summary-top-row">
        <div>
          <div class="summary-kicker">${escapeHtml(summaryData.kicker)}</div>
          <h2 class="summary-headline">${summaryData.headline}</h2>
        </div>
      </div>
      <p class="summary-commentary">${escapeHtml(summaryData.commentary)}</p>
      ${gamifiedExtra}
      <div class="summary-actions">
        ${jumpBtnHtml}
      </div>
    `;

    const jumpBtn = document.getElementById("jump-to-divider");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => playUnrollMotionBlur());
    }

    // 渲染「当下岁月中继站」置顶共鸣卡片
    const featured = cmp.featuredPoet;
    const tagText = copy.waystationTag(cmp);

    const recentPoet = cmp.recentGroup.length ? cmp.recentGroup[cmp.recentGroup.length - 1] : null;
    const nextPoet = cmp.nextTargets.length ? cmp.nextTargets[0] : null;

    const leftNeighborHtml = recentPoet
      ? `
        <div class="neighbor-item">
          <img class="neighbor-thumb" src="${escapeHtml(recentPoet.portrait)}" alt="${escapeHtml(recentPoet.name)}" />
          <div class="neighbor-text">
            <span class="neighbor-role">${cmp.sameAge.length ? "恰逢同龄知己" : "最近刚越过"}</span>
            <span class="neighbor-name">${escapeHtml(joinNames(cmp.recentGroup))} · ${recentPoet.age} 岁</span>
          </div>
        </div>
      `
      : `
        <div class="neighbor-item">
          <div class="neighbor-text">
            <span class="neighbor-role">回望起点</span>
            <span class="neighbor-name">芳华方盛 · 尚未超越任何一位</span>
          </div>
        </div>
      `;

    const rightNeighborHtml = nextPoet
      ? `
        <div class="neighbor-item">
          <img class="neighbor-thumb" src="${escapeHtml(nextPoet.portrait)}" alt="${escapeHtml(nextPoet.name)}" />
          <div class="neighbor-text">
            <span class="neighbor-role">前方下一站（还差 ${nextPoet.age - cmp.userAge} 年）</span>
            <span class="neighbor-name">${escapeHtml(joinNames(cmp.nextTargets))} · ${nextPoet.age} 岁</span>
          </div>
        </div>
      `
      : `
        <div class="neighbor-item">
          <div class="neighbor-text">
            <span class="neighbor-role">前路无限</span>
            <span class="neighbor-name">已越全谱最高寿 · 松鹤长春</span>
          </div>
        </div>
      `;

    dom.waystationCard.innerHTML = `
      <div class="waystation-head">
        <h3 class="waystation-title">当下岁月中继站 · 此岁寄语</h3>
        <span class="waystation-tag">${escapeHtml(tagText)}</span>
      </div>
      <div class="waystation-body">
        <div class="waystation-avatar-wrap">
          <img class="waystation-avatar" src="${escapeHtml(featured.portrait)}" alt="${escapeHtml(featured.name)}古风画像" />
        </div>
        <div class="waystation-quote-box">
          <p class="waystation-quote">“${escapeHtml(featured.resonanceQuote.text)}”</p>
          <p class="waystation-cite">
            —— <strong>${escapeHtml(featured.name)}</strong>（${escapeHtml(featured.dynasty)} · 享年 ${featured.age} 岁，${escapeHtml(featured.traditionalAgeText)}）${escapeHtml(featured.resonanceQuote.work)}
          </p>
        </div>
      </div>
      <div class="waystation-neighbors">
        ${leftNeighborHtml}
        ${rightNeighborHtml}
      </div>
    `;
  }

  /**
   * 构造「今岁所在」分界碑栏 HTML（内置「✦ 生成岁谱分享签」入口）
   */
  function buildDividerHtml(cmp) {
    const copy = TONE_COPY[state.tone];
    const info = copy.divider(cmp);
    const legendHtml =
      state.sortBy === "age"
        ? `<span class="legend-up">▲ 以上已超越 / 同龄</span><span>▼ 以下尚在前方</span>`
        : `<span class="legend-up">● 朱砂印为已超越</span><span>● 松石印为恰逢同龄</span>`;

    return `
      <div id="user-age-divider" class="user-divider" role="region" aria-label="今岁所在坐标栏">
        <div class="divider-left">
          <div class="divider-pin">
            <span class="divider-pin-num">${cmp.userAge}</span>
            <span class="divider-pin-unit">岁</span>
          </div>
          <div class="divider-copy">
            <p class="divider-title">${escapeHtml(info.title)}</p>
            <p class="divider-sub">${escapeHtml(info.sub)}</p>
            <div class="divider-legend">${legendHtml}</div>
          </div>
        </div>
        <div class="divider-right">
          <button type="button" class="divider-share-btn" id="open-share-btn">✦ 生成岁谱分享签</button>
        </div>
      </div>
    `;
  }

  /**
   * 构造单张诗人卡片 HTML（默认简略折叠视图，点击展开完整 Profile）
   */
  function buildPoetCardHtml(poet, userAge) {
    const copy = TONE_COPY[state.tone];
    const isExpanded = state.expandedIds.has(poet.id);
    let statusClass = "";
    let sealHtml = "";
    let deltaHtml = "";
    let compactStatusHtml = "";

    if (userAge !== null) {
      const compactLabel = escapeHtml(copy.compactStatusText(poet, userAge));
      if (userAge > poet.age) {
        statusClass = "status-outlived";
        sealHtml = `<div class="status-seal" aria-label="${escapeHtml(copy.stampOutlived)}">${escapeHtml(copy.stampOutlived)}</div>`;
        deltaHtml = `<div class="delta-pill is-outlived">${escapeHtml(copy.deltaText(poet, userAge))}</div>`;
        compactStatusHtml = `<span class="compact-seal-pill is-outlived">${compactLabel}</span>`;
      } else if (userAge === poet.age) {
        statusClass = "status-same";
        sealHtml = `<div class="status-seal seal-same" aria-label="${escapeHtml(copy.stampSame)}">${escapeHtml(copy.stampSame)}</div>`;
        deltaHtml = `<div class="delta-pill is-same">${escapeHtml(copy.deltaText(poet, userAge))}</div>`;
        compactStatusHtml = `<span class="compact-seal-pill is-same">${compactLabel}</span>`;
      } else {
        statusClass = "status-ahead";
        deltaHtml = `<div class="delta-pill is-ahead">${escapeHtml(copy.deltaText(poet, userAge))}</div>`;
        compactStatusHtml = `<span class="compact-seal-pill is-ahead">${compactLabel}</span>`;
      }
    }

    const quotesHtml = poet.quotes
      .map(
        (q) => `
          <blockquote class="quote-item">
            <p class="quote-text">${escapeHtml(q.text)}</p>
            <cite class="quote-work">—— ${escapeHtml(q.work)}</cite>
          </blockquote>
        `
      )
      .join("");

    return `
      <article class="timeline-item ${statusClass} ${isExpanded ? "is-expanded" : ""}" data-poet-id="${escapeHtml(poet.id)}" data-poet-age="${poet.age}">
        <div class="age-marker" aria-hidden="true">
          <div class="age-badge-circle">
            <span class="age-num">${poet.age}</span>
            <span class="age-suffix">岁</span>
          </div>
          <span class="marker-dynasty">${escapeHtml(poet.dynasty)}</span>
        </div>

        <div class="poet-card" role="button" tabindex="0" aria-expanded="${isExpanded ? "true" : "false"}" aria-label="${escapeHtml(poet.name)}（享年${poet.age}岁），点击${isExpanded ? "收起" : "展开"}完整生平与名句">
          ${sealHtml}
          <span class="expand-indicator" aria-hidden="true">▾</span>

          <div class="poet-top">
            <div class="portrait-frame">
              <img
                class="portrait-img"
                src="${escapeHtml(poet.portrait)}"
                alt="${escapeHtml(poet.name)}（${poet.age}岁）古绢工笔肖像"
                width="96"
                height="96"
                decoding="async"
              />
            </div>

            <div class="poet-meta">
              <div class="poet-name-row">
                <h3 class="poet-name">${escapeHtml(poet.name)}</h3>
                <span class="poet-courtesy-inline">${escapeHtml(poet.courtesy)}</span>
                <span class="poet-age-inline">享年 ${poet.age} 岁</span>
                <span class="poet-dynasty-pill">${escapeHtml(poet.dynastyDetail)}</span>
                <span class="poet-lv-badge">Lv.${poet.age}</span>
                ${compactStatusHtml}
              </div>

              <!-- 简略视图：仅展示一句代表名句，不带诗词篇名 -->
              <p class="compact-quote">${escapeHtml(poet.resonanceQuote.text)}</p>

              <!-- 展开态完整头信息 -->
              <div class="poet-expanded-submeta">
                <p class="poet-courtesy">${escapeHtml(poet.courtesy)}</p>
                <div class="poet-lifespan">
                  <span class="lifespan-years">${escapeHtml(poet.yearsText)}</span>
                  <span class="lifespan-sep">·</span>
                  <span>享年 <strong>${poet.age}</strong> 周岁</span>
                  <span class="lifespan-traditional">（${escapeHtml(poet.traditionalAgeText)}）</span>
                </div>
                ${deltaHtml}
              </div>
            </div>
          </div>

          <!-- 展开态完整档案：全部带出处名句 + 生命定格小传 -->
          <div class="poet-detail-collapse">
            <div class="poet-detail-inner">
              <div class="poet-quotes">
                ${quotesHtml}
              </div>
              <p class="poet-bio">
                <span class="poet-bio-label">生命定格</span>${escapeHtml(poet.bio)}
              </p>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * 渲染整条时间轴
   */
  function renderTimeline(cmp) {
    const ordered = POETS.slice().sort((a, b) => {
      if (state.sortBy === "chronology") {
        return a.chronologyYear - b.chronologyYear || a.age - b.age;
      }
      return a.age - b.age || a.chronologyYear - b.chronologyYear;
    });

    const fragments = [];
    let dividerInserted = false;
    const isAgeSort = state.sortBy === "age";

    // 历史朝代轴下也将「今岁所在」栏置顶于时间轴首部，方便随时点击生成分享签
    if (!isAgeSort && cmp !== null) {
      fragments.push(buildDividerHtml(cmp));
      dividerInserted = true;
    }

    ordered.forEach((poet) => {
      if (isAgeSort && cmp !== null && !dividerInserted && poet.age > cmp.userAge) {
        fragments.push(buildDividerHtml(cmp));
        dividerInserted = true;
      }
      fragments.push(buildPoetCardHtml(poet, state.userAge));
    });

    if (isAgeSort && cmp !== null && !dividerInserted) {
      fragments.push(buildDividerHtml(cmp));
    }

    dom.timelineList.innerHTML = fragments.join("");
    syncToggleAllBtn();

    // 绑定「今岁所在」栏内的「✦ 生成岁谱分享签」按钮
    const shareBtn = document.getElementById("open-share-btn");
    if (shareBtn && cmp) {
      shareBtn.addEventListener("click", () => {
        if (window.SharePoster && typeof window.SharePoster.open === "function") {
          window.SharePoster.open({
            cmp,
            poets: POETS,
            theme: state.theme,
            tone: state.tone,
            rank: getGamifiedRank(cmp.userAge),
            notify: showToast
          });
        }
      });
    }
  }

  /**
   * 清理残留动态模糊样式，确保静止态文字 100% 锐利
   */
  function clearMotionBlurArtifacts() {
    if (motionRafId !== null) {
      cancelAnimationFrame(motionRafId);
      motionRafId = null;
    }
    if (dom.blurFe) {
      if (typeof dom.blurFe.setStdDeviation === "function") {
        dom.blurFe.setStdDeviation(0, 0);
      }
      dom.blurFe.setAttribute("stdDeviation", "0 0");
    }
    if (dom.motionVeil) {
      dom.motionVeil.style.setProperty("--veil-opacity", "0");
      dom.motionVeil.style.setProperty("--veil-offset", "0px");
    }
    blurredNodes.forEach((el) => {
      el.classList.remove("is-motion-blurred");
      el.style.removeProperty("--motion-stretch");
      el.style.removeProperty("--motion-shift");
      el.style.removeProperty("--motion-blur-px");
    });
    blurredNodes = [];
  }

  function instantScrollTo(y) {
    try {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch (_err) {
      window.scrollTo(0, y);
    }
  }

  /**
   * 「展卷比岁」时间如梭引擎：
   * 使用 behavior:"instant" 帧同步下滑 + 真实瞬时滚动速度驱动纵向动态模糊
   */
  function playUnrollMotionBlur() {
    if (state.userAge === null) return;
    clearMotionBlurArtifacts();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    requestAnimationFrame(() => {
      const target = document.getElementById("user-age-divider") || dom.resultOverview;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const startY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const rawDestY = startY + rect.top - (window.innerHeight - rect.height) * 0.45;
      const destY = Math.max(0, Math.min(maxScroll, rawDestY));

      if (prefersReduced) {
        instantScrollTo(destY);
        return;
      }

      const travel = destY - startY;
      const absTravel = Math.abs(travel);
      const isShortJump = absTravel < 180;
      const shiftDirection = travel >= 0 ? 1 : -1;

      // 时长随滚动距离自适应，长距离穿越几十年更具“时间如梭”飞驰感
      const duration = Math.min(1300, Math.max(760, Math.round(520 + absTravel * 0.24)));
      const startTime = performance.now();
      let prevTime = startTime;
      let prevY = startY;
      let smoothedVel = 0;

      const candidates = Array.from(
        document.querySelectorAll("#result-overview, #timeline-list .timeline-item, #user-age-divider")
      );

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function step(now) {
        const elapsed = now - startTime;
        const dt = Math.max(8, now - prevTime);
        const t = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(t);

        const currentY = startY + travel * eased;
        instantScrollTo(currentY);

        // 根据本帧真实滚动像素速度（px/ms）驱动动态模糊强度，实现滚屏与模糊 100% 同步
        const pxPerMs = Math.abs(currentY - prevY) / dt;
        smoothedVel = smoothedVel * 0.42 + pxPerMs * 0.58;
        prevY = currentY;
        prevTime = now;

        const bell = Math.sin(Math.PI * t);
        const velFactor = isShortJump
          ? bell * 0.72
          : Math.min(1, smoothedVel / 2.6) * (0.35 + 0.65 * bell);

        const blurY = velFactor * 24;
        const softBlurPx = velFactor * 2.8;
        const stretch = 1 + velFactor * 0.054;
        const shiftPx = isShortJump
          ? (1 - easeOutCubic(t)) * 64 * shiftDirection
          : velFactor * 14 * shiftDirection;

        if (dom.blurFe) {
          if (typeof dom.blurFe.setStdDeviation === "function") {
            dom.blurFe.setStdDeviation(0, blurY);
          } else {
            dom.blurFe.setAttribute("stdDeviation", `0 ${blurY.toFixed(2)}`);
          }
        }

        if (dom.motionVeil) {
          dom.motionVeil.style.setProperty("--veil-opacity", (velFactor * 0.92).toFixed(3));
          dom.motionVeil.style.setProperty("--veil-offset", `${(-currentY * 0.68).toFixed(1)}px`);
        }

        const vh = window.innerHeight;
        const nextBlurred = [];

        for (let i = 0; i < candidates.length; i += 1) {
          const el = candidates[i];
          if (el.classList.contains("is-hidden")) continue;
          const r = el.getBoundingClientRect();
          const inBand = r.bottom >= -260 && r.top <= vh + 260;
          if (inBand && velFactor > 0.015) {
            el.classList.add("is-motion-blurred");
            el.style.setProperty("--motion-stretch", stretch.toFixed(4));
            el.style.setProperty("--motion-shift", `${shiftPx.toFixed(1)}px`);
            el.style.setProperty("--motion-blur-px", `${softBlurPx.toFixed(2)}px`);
            nextBlurred.push(el);
          } else if (el.classList.contains("is-motion-blurred")) {
            el.classList.remove("is-motion-blurred");
            el.style.removeProperty("--motion-stretch");
            el.style.removeProperty("--motion-shift");
            el.style.removeProperty("--motion-blur-px");
          }
        }
        blurredNodes = nextBlurred;

        if (t < 1) {
          motionRafId = requestAnimationFrame(step);
        } else {
          instantScrollTo(destY);
          clearMotionBlurArtifacts();
          const divider = document.getElementById("user-age-divider");
          if (divider) {
            divider.classList.remove("is-just-landed");
            void divider.offsetWidth;
            divider.classList.add("is-just-landed");
            setTimeout(() => {
              divider.classList.remove("is-just-landed");
            }, 760);
          }
        }
      }

      motionRafId = requestAnimationFrame(step);
    });
  }

  function scrollToDividerPlain() {
    if (state.userAge === null) return;
    requestAnimationFrame(() => {
      const target =
        state.sortBy === "age"
          ? document.getElementById("user-age-divider")
          : dom.resultOverview;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /**
   * 全量重绘视图
   */
  function renderAll(options) {
    const opts = options || {};
    syncChromeUI();
    const cmp = state.userAge !== null ? computeComparison(state.userAge) : null;
    renderOverview(cmp);
    renderTimeline(cmp);
    if (opts.scroll && cmp) {
      if (opts.withMotionBlur) {
        playUnrollMotionBlur();
      } else {
        scrollToDividerPlain();
      }
    }
  }

  function applyAge(rawValue, options) {
    const opts = options || {};
    const trimmed = String(rawValue).trim();
    if (!trimmed) {
      dom.ageError.textContent = "请先输入一个 1 至 120 之间的周岁整数。";
      dom.ageInput.focus();
      return false;
    }

    const num = Number(trimmed);
    if (!Number.isInteger(num) || num < 1 || num > 120) {
      dom.ageError.textContent = "请输入 1 到 120 之间的有效整数年龄。";
      dom.ageInput.focus();
      return false;
    }

    dom.ageError.textContent = "";
    state.userAge = num;
    dom.ageInput.value = String(num);
    renderAll({ scroll: Boolean(opts.scroll), withMotionBlur: Boolean(opts.withMotionBlur) });
    return true;
  }

  function clearAge() {
    clearMotionBlurArtifacts();
    dom.ageError.textContent = "";
    state.userAge = null;
    dom.ageInput.value = "";
    renderAll({ scroll: false });
  }

  function setTheme(theme) {
    if (theme !== "xuan" && theme !== "ink-gold") return;
    state.theme = theme;
    safeWriteStorage(STORAGE_KEYS.theme, theme);
    syncChromeUI();
  }

  function setTone(tone) {
    if (!TONE_COPY[tone]) return;
    state.tone = tone;
    safeWriteStorage(STORAGE_KEYS.tone, tone);
    renderAll({ scroll: false });
  }

  function setSortBy(sortBy) {
    if (sortBy !== "age" && sortBy !== "chronology") return;
    state.sortBy = sortBy;
    renderAll({ scroll: false });
  }

  function toggleCardExpansion(articleEl) {
    if (!articleEl) return;
    const poetId = articleEl.dataset.poetId;
    if (!poetId) return;

    const card = articleEl.querySelector(".poet-card");
    const isNowExpanded = !state.expandedIds.has(poetId);
    if (isNowExpanded) {
      state.expandedIds.add(poetId);
    } else {
      state.expandedIds.delete(poetId);
    }

    articleEl.classList.toggle("is-expanded", isNowExpanded);
    if (card) {
      card.setAttribute("aria-expanded", String(isNowExpanded));
    }
    syncToggleAllBtn();
  }

  function toggleAllCards() {
    const shouldExpandAll = state.expandedIds.size < TOTAL_POETS;
    if (shouldExpandAll) {
      POETS.forEach((p) => state.expandedIds.add(p.id));
    } else {
      state.expandedIds.clear();
    }

    dom.timelineList.querySelectorAll(".timeline-item").forEach((article) => {
      article.classList.toggle("is-expanded", shouldExpandAll);
      const card = article.querySelector(".poet-card");
      if (card) {
        card.setAttribute("aria-expanded", String(shouldExpandAll));
      }
    });
    syncToggleAllBtn();
  }

  function toggleDebugDrawer(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !state.debugOpen;
    state.debugOpen = next;
    if (next && state.debugSealHidden) {
      state.debugSealHidden = false;
    }
    syncChromeUI();
  }

  /**
   * 绑定全部交互事件
   */
  function bindEvents() {
    // 点击「展卷比岁」提交表单：触发纵向动态模糊展卷定位
    dom.ageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyAge(dom.ageInput.value, { scroll: true, withMotionBlur: true });
    });

    dom.ageClear.addEventListener("click", clearAge);

    dom.themeToggle.addEventListener("click", () => {
      setTheme(state.theme === "xuan" ? "ink-gold" : "xuan");
    });

    dom.sortButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setSortBy(btn.dataset.sort);
      });
    });

    if (dom.toggleAllCards) {
      dom.toggleAllCards.addEventListener("click", toggleAllCards);
    }

    // 诗人卡片点击展开 / 收起（委托监听，支持文本划选不误触）
    dom.timelineList.addEventListener("click", (e) => {
      const card = e.target.closest(".poet-card");
      if (!card) return;
      const sel = window.getSelection ? window.getSelection().toString().trim() : "";
      if (sel.length > 0) return;
      const article = card.closest(".timeline-item");
      toggleCardExpansion(article);
    });

    dom.timelineList.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".poet-card");
      if (!card) return;
      e.preventDefault();
      const article = card.closest(".timeline-item");
      toggleCardExpansion(article);
    });

    // Debug 抽屉与角印事件
    dom.debugToggle.addEventListener("click", () => {
      toggleDebugDrawer();
    });

    dom.debugClose.addEventListener("click", () => {
      toggleDebugDrawer(false);
    });

    dom.debugToneBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setTone(btn.dataset.toneOpt);
      });
    });

    dom.debugThemeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setTheme(btn.dataset.themeOpt);
      });
    });

    dom.debugSortBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setSortBy(btn.dataset.sortOpt);
      });
    });

    // 拖动 Debug 年龄滑条实时刷新，不触发动态模糊滚动以免视口乱跳
    dom.debugAgeSlider.addEventListener("input", (e) => {
      applyAge(e.target.value, { scroll: false, withMotionBlur: false });
    });

    dom.debugJumpDivider.addEventListener("click", () => {
      if (state.userAge === null) {
        applyAge(dom.debugAgeSlider.value, { scroll: true, withMotionBlur: true });
      } else {
        playUnrollMotionBlur();
      }
    });

    dom.debugResetAge.addEventListener("click", clearAge);

    dom.debugHideSeal.addEventListener("click", () => {
      state.debugSealHidden = true;
      state.debugOpen = false;
      syncChromeUI();
      showToast("已隐藏调试角印，按 D 键或连点主标题 3 次可重新唤出");
    });

    // 快捷键 D 唤出/收起 Debug 抽屉
    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
      if (activeTag === "input" || activeTag === "textarea" || activeTag === "select") {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        const wasHidden = state.debugSealHidden;
        toggleDebugDrawer(!state.debugOpen);
        if (wasHidden) {
          showToast("已恢复风格调试实验台");
        }
      } else if (e.key === "Escape" && state.debugOpen) {
        toggleDebugDrawer(false);
      }
    });

    // 连点主标题 3 次唤出 Debug 抽屉
    dom.siteTitle.addEventListener("click", () => {
      titleClickCount += 1;
      clearTimeout(titleClickTimer);
      if (titleClickCount >= 3) {
        titleClickCount = 0;
        state.debugSealHidden = false;
        toggleDebugDrawer(true);
        showToast("已唤出风格调试实验台");
      } else {
        titleClickTimer = setTimeout(() => {
          titleClickCount = 0;
        }, 700);
      }
    });
  }

  /**
   * 初始化：读取存储偏好与 URL 参数
   */
  function init() {
    const savedTheme = safeReadStorage(STORAGE_KEYS.theme);
    if (savedTheme === "xuan" || savedTheme === "ink-gold") {
      state.theme = savedTheme;
    }

    const savedTone = safeReadStorage(STORAGE_KEYS.tone);
    if (savedTone && TONE_COPY[savedTone]) {
      state.tone = savedTone;
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("debug") === "1") {
      state.debugOpen = true;
    }
    const urlTheme = params.get("theme");
    if (urlTheme === "xuan" || urlTheme === "ink-gold") {
      state.theme = urlTheme;
    }
    const urlTone = params.get("tone");
    if (urlTone && TONE_COPY[urlTone]) {
      state.tone = urlTone;
    }

    const urlAge = params.get("age");
    if (urlAge) {
      const parsed = Number(urlAge);
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 120) {
        state.userAge = parsed;
        dom.ageInput.value = String(parsed);
      }
    }

    bindEvents();
    renderAll({ scroll: false });
  }

  init();
})();
