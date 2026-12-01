/* 工具目录数据 —— 想上架新工具，把 HTML 放进本目录，然后在 QW_TOOLS 里加一条即可。 */

window.QW_SITE = {
  repo: 'https://github.com/cjzhou0604/playground'
};

window.QW_TOOLS = [
  {
    slug: 'english-vocab',
    name: '单词本',
    en: 'English Vocab',
    file: 'tools/english-vocab.html',
    category: 'study',
    accent: '#7181ff',
    ink: '#0d1220',
    updated: '2026-12-01',
    desc: '英语单词背诵：按熟悉度加权抽卡复习，中英双向；测试可选四选一或默写，配套正确率统计与错题回顾，词库可自建或导入。',
    feats: [
      '内置 107 个词条，含词性、中文释义和英文释义',
      '复习按熟悉度加权抽卡，越生的词出现越多，中英双向',
      '测试可自定题量与题型：四选一或默写，考完看正确率与错题',
      '词库增删改、批量删除、JSON 导入导出，进度自动存在本机'
    ],
    tags: ['英语', '背单词', '自测', '复习', '离线'],
    art: {
      kind: 'word',
      word: 'peculiar',
      pos: 'adj.',
      cn: '怪异的；不寻常的',
      known: '熟悉',
      unknown: '不熟悉'
    }
  },
  {
    slug: 'sumzle',
    name: 'Sumzle',
    en: '猜等式',
    file: 'tools/Sumzle.html',
    category: 'game',
    accent: '#66d3f2',
    ink: '#10142b',
    updated: '2026-11-24',
    desc: 'Wordle 变体：答案不是单词而是一条等式。逐字符猜出被隐藏的算式，靠绿/黄/灰反馈排除干扰。',
    feats: [
      '三档难度：只有加减 / 含乘除 / 小数运算',
      '猜测次数 3–8 次可选，等式长度随难度变化',
      '提交时实时校验等式是否成立，错了会告诉你哪边不等',
      '屏幕小键盘 + 实体键盘都能输入，按键颜色会记住'
    ],
    tags: ['益智', '数学', 'Wordle', '中文', '离线'],
    art: {
      kind: 'eq',
      cells: [ {v:'1',s:'ok'}, {v:'2',s:'near'}, {v:'+'}, {v:'3',s:'ok'}, {v:'='} ]
    }
  },
  {
    slug: 'vector-minesweeper',
    name: '向量扫雷',
    en: 'Vector Minesweeper',
    file: 'tools/vector-minesweeper.html',
    category: 'game',
    accent: '#e94560',
    ink: '#1a1a2e',
    updated: '2026-10-18',
    desc: '扫雷的向量版本：每个雷都是一个单位向量，提示数字是周围雷的向量之和的模长——所以会出现 √2、√5 这种数。',
    feats: [
      '9×9 / 12×12 / 16×16 三档棋盘，雷数 8 / 20 / 40',
      '四种向量旗子：→ + 、← − 、↑ +i 、↓ −i',
      '首击必定安全，计时与通关判定齐全',
      '困难模式要求旗子向量也猜对才算赢'
    ],
    tags: ['益智', '扫雷', '向量', '数学', '离线'],
    art: {
      kind: 'mines',
      cells: [ {}, {v:'√2'}, {}, {f:'⚑'}, {v:'1'}, {}, {f:'⚑'}, {}, {}, {v:'√5'}, {f:'⚑'}, {}, {v:'2'}, {}, {}, {f:'⚑'} ]
    }
  },
  {
    slug: 'matrix',
    name: '矩阵计算器',
    en: 'Matrix Calculator',
    file: 'tools/matrix-calculator.html',
    category: 'study',
    accent: '#6c7cff',
    ink: '#0f1117',
    updated: '2026-11-16',
    desc: '线性代数作业工作台，全程用分数精确计算不出现小数误差。分「单矩阵变换」和「多矩阵运算」两个标签页。',
    feats: [
      '初等行/列变换、阶梯形与简化阶梯形，步骤可回看',
      '行列式、秩、逆、转置、伴随、迹、零度一键出结果',
      '解 Ax = b：无解 / 唯一解 / 无穷多解并给出通解',
      '点积、外积、模长，矩阵最大到 20 阶'
    ],
    tags: ['学习', '线性代数', '矩阵', '方程组', '离线'],
    art: {
      kind: 'matrix',
      rows: [ ['1','0','2'], ['0','4','0'], ['3','0','1'] ],
      pivot: '4'
    }
  }
];
