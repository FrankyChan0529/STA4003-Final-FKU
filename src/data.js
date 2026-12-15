const bi = (zh, en) => ({ zh, en });
const f = (labelZh, labelEn, latex) => ({ label: bi(labelZh, labelEn), latex });

export const pick = (value, lang = 'en') => {
  if (value && typeof value === 'object' && 'zh' in value && 'en' in value) {
    return value[lang] || value.en || value.zh;
  }
  return value;
};

export const SUBJECTS = [
  {
    id: 'sta4003',
    name: 'STA4003 时间序列分析',
    nameEn: 'STA4003 Time Series Analysis',
    subtitle: '2026 Fall · 期末突击 · Slides 1–8 + PPT + HW',
    chapters: [
      {
        id: 'ch1',
        number: '01',
        title: bi('绪论与时间序列图形', 'Introduction & Time Series Graphics'),
        short: bi('图形与结构', 'Graphics & Structure'),
        description: bi('先看结构再建模：时间图、季节图、滞后图与季节周期。', 'See structure before modeling: time plots, seasonal plots, lag plots and seasonal periods.'),
        knowledge: [
          {
            id: 'kp1-1',
            title: bi('时间序列与时间索引', 'Time Series and Time Index'),
            core: false,
            tags: [bi('概念', 'Concept'), bi('基础', 'Basics')],
            source: 'Slide 1 · PPT pp.1–4',
            summary: bi('时间序列是按时间索引的一列观测；分析的核心是描述模式、建模依赖与预测未来。', 'A time series is a sequence of observations indexed by time; the core tasks are describing patterns, modeling dependence, and forecasting.'),
            corePoints: [
              bi('时间索引是数据的一部分：画图前先检查顺序、采样间隔、等间隔性、缺失/重复与日历特征。', 'The time index is part of the data: before plotting, check ordering, sampling interval, equal spacing, missing/duplicated points, and calendar features.'),
              bi('时间序列分析研究由时间顺序产生的模式与依赖，并用于描述或预测过程。', 'Time-series analysis studies patterns and dependence created by time order and uses them to describe or forecast the process.')
            ],
            details: [
              bi('统计上把时间序列写为随机变量序列 $\\{x_t : t \\in T\\}$，通常 $t = 0, \\pm1, \\pm2, \\dots$。课程中“时间序列”可指潜在过程，也可指其观测实现。', 'Statistically, a time series is a sequence of random variables $\\{x_t : t \\in T\\}$, typically $t = 0, \\pm1, \\pm2, \\dots$. In this course it may refer to the underlying process or its observed realization.'),
              bi('三个核心任务：描述模式（describe）、建模依赖（model dependence）、预测未来（forecast）。', 'Three core tasks: describe patterns, model dependence, and forecast future values.')
            ],
            formulas: [
              f('基本写法', 'Notation', String.raw`\{x_t : t \in T\},\quad t = 0, \pm 1, \pm 2, \dots`)
            ],
            related: ['kp1-4', 'kp2-1']
          },
          {
            id: 'kp1-2',
            title: bi('六大结构特征', 'Six Structural Features'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('图形', 'Graphics')],
            source: 'Slide 1 · PPT pp.5–7',
            summary: bi('时间图要依次检查：水平、趋势、季节性、周期、波动变化、异常事件。', 'Inspect a time plot for level, trend, seasonality, cycles, changing variation, and irregular events.'),
            corePoints: [
              bi('季节性 = 按已知固定日历频率重复；周期 = 非固定频率的起伏（常见混淆点）。', 'Seasonality repeats at a known fixed calendar frequency; cycles rise and fall at non-fixed frequencies (a common trap).'),
              bi('趋势可以是长期上升/下降，方向可以改变，不必是直线。', 'A trend is a long-term increase or decrease; it may change direction and need not be linear.'),
              bi('波动变化（changing variation）与异常事件（outliers、水平突变、缺失/重复）需要单独报告。', 'Changing variation and irregular events (outliers, level shifts, gaps/duplicates) should be reported separately.')
            ],
            details: [
              bi('Level：典型高度；Trend：长期增减；Seasonality：固定日历频率重复；Cycles：非固定频率起伏；Changing variation：波动幅度随时间/水平改变；Irregular events：异常值、突变、缺失或重复。', 'Level: typical height; Trend: long-term increase/decrease; Seasonality: fixed calendar-frequency repetition; Cycles: non-fixed-frequency rises/falls; Changing variation: spread changes over time/level; Irregular events: outliers, shifts, gaps or duplicates.'),
              bi('没有强模式的序列通常很难用过去水平预测；波动变化会违反方差恒定假设。', 'A series without strong patterns is hard to forecast from past levels; changing variation violates constant-variance assumptions.')
            ],
            formulas: [],
            related: ['kp1-3', 'kp1-4', 'kp3-3']
          },
          {
            id: 'kp1-3',
            title: bi('采样间隔与季节周期 m', 'Sampling Interval and Seasonal Period m'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 1 · PPT pp.8–10',
            summary: bi('采样间隔是相邻观测的时间距离；季节周期 m 是一个完整季节循环中的观测个数。', 'The sampling interval is the time between consecutive observations; the seasonal period m is the number of observations in one complete seasonal cycle.'),
            corePoints: [
              bi('季度/年季 $m=4$；月度 $m=12$；日度/周季 $m=7$；小时/日季 $m=24$。', 'Quarterly/annual: $m=4$; monthly: $m=12$; daily/weekly: $m=7$; hourly/daily: $m=24$.'),
              bi('季节性意味着 $x_t$ 与 $x_{t-m}$ 形态相似；同一序列可有多个季节周期（小时电力：日 $m_1=24$、周 $m_2=168$、年 $m_3=8766$）。', 'Seasonality means $x_t$ resembles $x_{t-m}$; one series may have multiple seasonal periods (hourly electricity: daily $m_1=24$, weekly $m_2=168$, annual $m_3=8766$).')
            ],
            details: [
              bi('选择关注哪个季节性：看时间图、背景机制、序列长度，以及按不同季节周期画出的季节图。', 'Which seasonality to focus on: time plot, context/mechanism, series length, and seasonal plots at different periods.'),
              bi('判断季节周期时先确认数据频率，不要只凭图形猜。', 'Confirm the data frequency before choosing m; do not guess from the plot alone.')
            ],
            formulas: [
              f('季节周期示例', 'Seasonal period examples', String.raw`\text{Quarterly}\to 4,\ \text{Monthly}\to 12,\ \text{Daily/weekly}\to 7,\ \text{Hourly/daily}\to 24`),
              f('季节性含义', 'Meaning of seasonality', String.raw`x_t \approx x_{t-m}`)
            ],
            related: ['kp1-2', 'kp1-4', 'kp7-7']
          },
          {
            id: 'kp1-4',
            title: bi('探索性图形：季节图与滞后图', 'Exploratory Plots: Seasonal and Lag Plots'),
            core: false,
            tags: [bi('图形', 'Graphics'), bi('识别', 'Identification')],
            source: 'Slide 1 · PPT pp.11–14',
            summary: bi('季节图比较跨循环形态；滞后图揭示时间依赖；散点图比较同一时刻的两个测量。', 'Seasonal plots compare cycles; lag plots reveal temporal dependence; scatterplots compare two measurements at the same time.'),
            corePoints: [
              bi('滞后图：$y_t$ 对 $y_{t-k}$ 散点图；上升对角线 → 正依赖，下降对角线 → 负依赖，弥散云 → 信息少。', 'Lag plot: scatterplot of $y_t$ against $y_{t-k}$; upward diagonal → positive dependence, downward → negative, diffuse cloud → little information.'),
              bi('lag k 应远小于观测总数；$k=4,8$ 正相关、$k=2,6$ 负相关提示季节周期 $m=4$ 与峰谷对照。', 'Lag k should be much smaller than n; positive at $k=4,8$ and negative at $k=2,6$ suggests seasonal period $m=4$ with peaks vs troughs.')
            ],
            details: [
              bi('季节图把“季节”放在横轴，每个完整季节循环画一条线，用于比较不同年份/循环形态；季节子序列图对每个季节单独画跨年图。', 'A seasonal plot places seasons on the x-axis and draws one line per complete cycle; seasonal subseries plots show one plot per season across years.'),
              bi('散点图可揭示汇总统计遗漏的非线性关系；滞后图是时间依赖的视觉摘要，ACF 会进一步量化。', 'Scatterplots can reveal nonlinearity missed by summary statistics; lag plots are visual summaries of temporal dependence that ACF later quantifies.')
            ],
            formulas: [],
            related: ['kp1-2', 'kp2-4', 'kp4-6']
          }
        ]
      },
      {
        id: 'ch2',
        number: '02',
        title: bi('依赖性与平稳性', 'Dependence and Stationarity'),
        short: bi('平稳与相关', 'Stationarity & Correlation'),
        description: bi('均值函数、自协方差、ACF、严/弱平稳、白噪声与随机游走。', 'Mean function, autocovariance, ACF, strict/weak stationarity, white noise and random walks.'),
        knowledge: [
          {
            id: 'kp2-1',
            title: bi('均值函数、自协方差与自相关', 'Mean Function, Autocovariance and ACF'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 2 · PPT pp.1–6',
            summary: bi('总体层面用 $\\mu_t$、$\\gamma(s,t)$、$\\rho(s,t)$ 概括时间序列；样本层面用 $\\bar x$、$\\hat\\gamma(h)$、$\\hat\\rho(h)$。', 'Population summaries are $\\mu_t$, $\\gamma(s,t)$, $\\rho(s,t)$; sample summaries are $\\bar x$, $\\hat\\gamma(h)$, $\\hat\\rho(h)$.'),
            corePoints: [
              bi('$\\gamma(h)=\\gamma(-h)$ 对称；$\\gamma(0)=\\operatorname{Var}(x_t)$；$|\\rho(h)|\\le 1$（Cauchy–Schwarz）。', '$\\gamma(h)=\\gamma(-h)$; $\\gamma(0)=\\operatorname{Var}(x_t)$; $|\\rho(h)|\\le 1$ (Cauchy–Schwarz).'),
              bi('样本自协方差 $\\hat\\gamma(h)=\\frac1n\\sum(x_t-\\bar x)(x_{t-h}-\\bar x)$，分母是 $n$ 不是 $n-h$。', 'Sample autocovariance $\\hat\\gamma(h)=\\frac1n\\sum(x_t-\\bar x)(x_{t-h}-\\bar x)$: divide by $n$, not $n-h$.'),
              bi('白噪声下 $\\hat\\rho(h)\\approx N(0,1/n)$，逐点 95% 参考线约 $\\pm1.96/\\sqrt n$（常用 $\\pm2/\\sqrt n$）。', 'Under white noise, $\\hat\\rho(h)\\approx N(0,1/n)$; pointwise 95% limits are about $\\pm1.96/\\sqrt n$ (often $\\pm2/\\sqrt n$).')
            ],
            details: [
              bi('自协方差 $\\gamma(s,t)=\\operatorname{Cov}(x_s,x_t)=E[(x_s-\\mu_s)(x_t-\\mu_t)]$；自相关 $\\rho(s,t)=\\gamma(s,t)/\\sqrt{\\gamma(s,s)\\gamma(t,t)}$。', 'Autocovariance $\\gamma(s,t)=\\operatorname{Cov}(x_s,x_t)=E[(x_s-\\mu_s)(x_t-\\mu_t)]$; autocorrelation $\\rho(s,t)=\\gamma(s,t)/\\sqrt{\\gamma(s,s)\\gamma(t,t)}$.'),
              bi('$\\gamma(s,t)=0$ 只表示无线性关联；联合高斯下才等价于独立。Ljung–Box 检验多个滞后是否联合为零。', '$\\gamma(s,t)=0$ means no linear association; it implies independence only under joint Gaussianity. Ljung–Box jointly tests several lags.'),
              bi('互相关 CCF：$\\gamma_{xy}(h)=\\operatorname{Cov}(x_{t+h},y_t)$；共同趋势/季节会造成伪相关，可先 prewhitening 再判读。', 'Cross-correlation CCF: $\\gamma_{xy}(h)=\\operatorname{Cov}(x_{t+h},y_t)$; common trends/seasons can create spurious correlation — prewhiten first.')
            ],
            formulas: [
              f('自协方差与自相关', 'Autocovariance and ACF', String.raw`\begin{aligned}
\gamma(s,t)&=\operatorname{Cov}(x_s,x_t)\\
\rho(s,t)&=\frac{\gamma(s,t)}{\sqrt{\gamma(s,s)\gamma(t,t)}}
\end{aligned}`),
              f('样本矩', 'Sample moments', String.raw`\hat\gamma(h)=\frac1n\sum_{t=h+1}^{n}(x_t-\bar x)(x_{t-h}-\bar x),\qquad
\hat\rho(h)=\frac{\hat\gamma(h)}{\hat\gamma(0)}`),
              f('Ljung–Box', 'Ljung–Box', String.raw`Q=n(n+2)\sum_{h=1}^{H}\frac{\hat\rho(h)^2}{n-h}\ \approx\ \chi^2_H`)
            ],
            related: ['kp2-2', 'kp2-4', 'kp4-5']
          },
          {
            id: 'kp2-2',
            title: bi('严平稳与弱平稳', 'Strict and Weak Stationarity'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('概念', 'Concept')],
            source: 'Slide 2 · PPT pp.7–10',
            summary: bi('弱平稳要求均值常数、自协方差只依赖滞后、二阶矩有限；严平稳要求任意有限维分布平移不变。', 'Weak stationarity requires constant mean, autocovariance depending only on lag, and finite second moments; strict stationarity requires shift-invariance of all finite-dimensional distributions.'),
            corePoints: [
              bi('严平稳 + 二阶矩有限 $\\Rightarrow$ 弱平稳；反之一般不成立。', 'Strict stationarity + finite second moments $\\Rightarrow$ weak stationarity; the converse is generally false.'),
              bi('课程中“平稳”默认指弱平稳：$E(x_t)=\\mu$ 常数，$\\gamma(s,t)=\\gamma(s-t)$ 只依赖滞后。', 'In this course, “stationary” means weak stationarity: constant $E(x_t)=\\mu$ and $\\gamma(s,t)=\\gamma(s-t)$ depending only on lag.'),
              bi('弱平稳不等于因果平稳：非因果解可能依赖未来冲击（见 Slide 4）。', 'Weak stationarity is not causal stationarity: a noncausal solution may depend on future shocks (see Slide 4).')
            ],
            details: [
              bi('严平稳：任意子集的联合分布在时间平移下不变；弱平稳只控制一、二阶矩。', 'Strict stationarity: all finite-dimensional distributions are invariant under time shifts; weak stationarity controls only first and second moments.'),
              bi('对平稳序列，ACF 有界、对称、非负定；模型参数（如 AR 根）不满足平稳条件时，序列水平或方差随时间变化。', 'For a stationary series, ACF is bounded, symmetric, and nonnegative definite; if AR roots violate stationarity, level or variance changes with time.')
            ],
            formulas: [
              f('弱平稳三条件', 'Three conditions for weak stationarity', String.raw`\begin{aligned}
E(x_t)&=\mu\quad(\text{constant})\\
\gamma(s,t)&=\gamma(s-t)=\gamma(h)\\
\gamma(0)&=\operatorname{Var}(x_t)<\infty
\end{aligned}`)
            ],
            related: ['kp2-1', 'kp2-3', 'kp4-2']
          },
          {
            id: 'kp2-3',
            title: bi('三个基准过程', 'Three Benchmark Processes'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 2 · PPT pp.11–15',
            summary: bi('白噪声与有限滑动平均平稳；随机游走非平稳且方差随时间线性增长。', 'White noise and finite moving averages are stationary; a random walk is nonstationary with variance growing linearly in time.'),
            corePoints: [
              bi('白噪声：均值 0、方差 $\\sigma_w^2$、非零滞后协方差为 0，不要求独立。', 'White noise: zero mean, variance $\\sigma_w^2$, zero covariance at nonzero lags; independence is not required.'),
              bi('3 点 MA：$v_t=(w_{t-1}+w_t+w_{t+1})/3$；$\\gamma(0)=\\sigma_w^2/3$，$\\gamma(\\pm1)=2\\sigma_w^2/9$，$\\gamma(\\pm2)=\\sigma_w^2/9$，其余 0。', '3-point MA: $v_t=(w_{t-1}+w_t+w_{t+1})/3$; $\\gamma(0)=\\sigma_w^2/3$, $\\gamma(\\pm1)=2\\sigma_w^2/9$, $\\gamma(\\pm2)=\\sigma_w^2/9$, else 0.'),
              bi('随机游走 $x_t=x_{t-1}+w_t$：$E(x_t)=x_0$，$\\operatorname{Var}(x_t)=t\\sigma_w^2$，不平稳；差分后为白噪声。', 'Random walk $x_t=x_{t-1}+w_t$: $E(x_t)=x_0$, $\\operatorname{Var}(x_t)=t\\sigma_w^2$, nonstationary; first difference is white noise.')
            ],
            details: [
              bi('因果滑动平均总是平稳（有限项白噪声线性组合）；随机游走的冲击永久累积，导致方差随时间增长。', 'A causal moving average is always stationary (finite linear combination of white noise); random-walk shocks accumulate forever, so variance grows with time.'),
              bi('平稳性判断题通常从均值/方差/协方差是否依赖 $t$ 入手，或用 AR 根条件。', 'Stationarity checks usually ask whether mean/variance/covariance depend on $t$, or use AR root conditions.')
            ],
            formulas: [
              f('白噪声', 'White noise', String.raw`\gamma(0)=\sigma_w^2,\qquad \gamma(h)=0\quad(h\neq0)`),
              f('3 点滑动平均', '3-point moving average', String.raw`\gamma(0)=\sigma_w^2/3,\quad \gamma(\pm1)=2\sigma_w^2/9,\quad \gamma(\pm2)=\sigma_w^2/9`),
              f('随机游走', 'Random walk', String.raw`\operatorname{Var}(x_t)=t\sigma_w^2,\qquad \operatorname{Cov}(x_s,x_t)=\min(s,t)\sigma_w^2`)
            ],
            related: ['kp2-1', 'kp2-2', 'kp2-5']
          },
          {
            id: 'kp2-4',
            title: bi('样本 ACF、Ljung–Box 与 CCF', 'Sample ACF, Ljung–Box and CCF'),
            core: true,
            tags: [bi('诊断', 'Diagnostics'), bi('高频', 'High-yield')],
            source: 'Slide 2 · PPT pp.16–21',
            summary: bi('样本 ACF 用参考线看是否显著非零；Ljung–Box 联合检验多个滞后；CCF 衡量两序列互相关。', 'Sample ACF checks significance using reference bands; Ljung–Box jointly tests several lags; CCF measures cross-correlation.'),
            corePoints: [
              bi('逐点 95% 参考线 $\\pm1.96/\\sqrt n$ 只是点态近似，不是联合检验；$n=100$ 时约 $\\pm0.196$。', 'Pointwise 95% limits $\\pm1.96/\\sqrt n$ are not a joint test; for $n=100$ they are about $\\pm0.196$.'),
              bi('Ljung–Box 原假设 $\\rho(1)=\\cdots=\\rho(H)=0$；拟合 ARMA($p,q$) 后自由度变为 $H-p-q$。', 'Ljung–Box $H_0:\rho(1)=\\cdots=\\rho(H)=0$; after fitting ARMA($p,q$) the df becomes $H-p-q$.'),
              bi('CCF 可能被共同趋势/季节伪相关污染；零相关不等于独立。', 'CCF can be contaminated by common trends/seasons; zero correlation does not imply independence.')
            ],
            details: [
              bi('样本 ACF 是描述性诊断：超出参考线提示依赖，但不等于模型一定正确。', 'Sample ACF is descriptive: exceeding the band suggests dependence, but does not prove a model is right.'),
              bi('Ljung–Box 大 $Q$（小 p 值）拒绝无自相关；不拒绝只是“无证据反对”，不是证明。', 'Large $Q$ (small p-value) rejects no autocorrelation; non-rejection is only absence of evidence, not proof.')
            ],
            formulas: [
              f('参考线', 'Reference limits', String.raw`\pm\frac{1.96}{\sqrt n}\quad(\text{often }\pm 2/\sqrt n)`),
              f('Ljung–Box', 'Ljung–Box', String.raw`Q=n(n+2)\sum_{h=1}^{H}\frac{\hat\rho(h)^2}{n-h}\approx\chi^2_{H-p-q}`),
              f('CCF', 'Cross-correlation', String.raw`\gamma_{xy}(h)=\operatorname{Cov}(x_{t+h},y_t),\qquad
\rho_{xy}(h)=\frac{\gamma_{xy}(h)}{\sqrt{\gamma_x(0)\gamma_y(0)}}`)
            ],
            related: ['kp2-1', 'kp3-2', 'kp7-5']
          },
          {
            id: 'kp2-5',
            title: bi('变换、差分与后移算子', 'Transformations, Differencing and Backshift'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('操作', 'Operation')],
            source: 'Slide 2 · PPT pp.22–27',
            summary: bi('方差变化用变换（log/Box–Cox）；水平/趋势非平稳用差分；过多差分会产生人为依赖。', 'Use transformations (log/Box–Cox) for changing variance and differencing for level/trend nonstationarity; over-differencing creates artificial dependence.'),
            corePoints: [
              bi('一阶差分 $\\nabla x_t=x_t-x_{t-1}=(1-B)x_t$；季节差分 $\\nabla_sx_t=x_t-x_{t-s}=(1-B^s)x_t$。', 'First difference $\\nabla x_t=x_t-x_{t-1}=(1-B)x_t$; seasonal difference $\\nabla_sx_t=x_t-x_{t-s}=(1-B^s)x_t$.'),
              bi('后移算子：$Bx_t=x_{t-1}$，$B^kx_t=x_{t-k}$。', 'Backshift operator: $Bx_t=x_{t-1}$, $B^kx_t=x_{t-k}$.'),
              bi('过度差分：白噪声差分后变成 MA(1) 且 $\\rho(1)=-1/2$；平稳 AR 差分后 MA 因子有单位根，不可逆。', 'Over-differencing: differenced white noise becomes MA(1) with $\\rho(1)=-1/2$; differencing stationary AR adds a unit-root MA factor, which is noninvertible.')
            ],
            details: [
              bi('典型流程：先看时间图 → 方差不稳做 log/Box–Cox → 仍有趋势做差分 → 检查 ACF 是否接近白噪声。', 'Typical workflow: plot → log/Box–Cox if variance unstable → difference if trend remains → check ACF for white-noise-like behavior.'),
              bi('差分确定性趋势会引入人为相关：$\\nabla(\\beta_0+\\beta_1t+\\varepsilon_t)=\\beta_1+\\varepsilon_t-\\varepsilon_{t-1}$。', 'Differencing a deterministic trend introduces artificial dependence: $\\nabla(\\beta_0+\\beta_1t+\\varepsilon_t)=\\beta_1+\\varepsilon_t-\\varepsilon_{t-1}$.')
            ],
            formulas: [
              f('差分算子', 'Difference operator', String.raw`\nabla x_t=(1-B)x_t=x_t-x_{t-1}`),
              f('季节差分与后移算子', 'Seasonal difference and backshift', String.raw`\nabla_s x_t=(1-B^s)x_t=x_t-x_{t-s},\qquad B^k x_t=x_{t-k}`)
            ],
            related: ['kp3-3', 'kp7-1', 'kp7-2']
          }
        ]
      },
      {
        id: 'ch3',
        number: '03',
        title: bi('回归与平滑', 'Regression and Smoothing'),
        short: bi('均值结构与诊断', 'Mean Structure & Diagnostics'),
        description: bi('回归、季节哑变量、残差诊断、确定性 vs 随机趋势、四种平滑器。', 'Regression, seasonal dummies, residual diagnostics, deterministic vs stochastic trends, four smoothers.'),
        knowledge: [
          {
            id: 'kp3-1',
            title: bi('回归模型与预测变量', 'Regression Models and Predictors'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('建模', 'Modeling')],
            source: 'Slide 3 · PPT pp.1–7',
            summary: bi('用时间、季节哑变量、干预变量等解释均值结构；$s$ 个季节用 $s-1$ 个哑变量。', 'Use time, seasonal dummies and interventions to explain mean structure; use $s-1$ dummies for $s$ seasons.'),
            corePoints: [
              bi('模型 $x_t=m_t+e_t$，回归 $\\hat m_t=\\hat\\beta_0+\\sum\\hat\\beta_k z_{kt}$。', 'Model $x_t=m_t+e_t$; regression $\\hat m_t=\\hat\\beta_0+\\sum\\hat\\beta_k z_{kt}$.'),
              bi('$s$ 个季节 + 截距时只需 $s-1$ 个季节哑变量，避免虚拟变量陷阱；参考季节的含义要写清。', '$s$ seasons + intercept needs only $s-1$ seasonal dummies to avoid the dummy-variable trap; state the reference season clearly.'),
              bi('时间序列回归的主要麻烦：误差可能自相关，使 OLS 的标准误、t/F 检验失效（估计本身未必失效）。', 'Key complication: errors may be autocorrelated, making OLS standard errors and t/F tests invalid (estimates may still be unbiased).')
            ],
            details: [
              bi('常见预测变量：时间 $t$、季节哑变量、干预/事件哑变量、非线性时间项（多项式、分段线性）。', 'Common predictors: time $t$, seasonal dummies, intervention/event dummies, nonlinear time terms (polynomials, piecewise linear).'),
              bi('多项式温度项等可先中心化 $(T_t-\\bar T)$ 以降低共线性。', 'Center polynomial terms such as $(T_t-\\bar T)$ to reduce collinearity.')
            ],
            formulas: [
              f('月度趋势+季节回归', 'Monthly trend + seasonality regression', String.raw`x_t=\beta_0+\beta_1 t+\beta_2 d_{t2}+\cdots+\beta_{12}d_{t,12}+\varepsilon_t`),
              f('哑变量个数', 'Number of dummies', String.raw`s\text{ seasons}+\text{intercept}\ \Rightarrow\ s-1\text{ seasonal dummies}`)
            ],
            related: ['kp3-2', 'kp3-3', 'kp7-8']
          },
          {
            id: 'kp3-2',
            title: bi('残差诊断：先诊断，再模型选择', 'Residual Diagnostics: Diagnose First'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('诊断', 'Diagnostics')],
            source: 'Slide 3 · PPT pp.8–10',
            summary: bi('回归后把残差 $e_t$ 当作新的时间序列检查；常规诊断 + 时间结构诊断。', 'After regression, treat residuals $e_t$ as a new time series; use standard and time-structure diagnostics.'),
            corePoints: [
              bi('常规：残差直方图、残差 vs 拟合值、残差 vs 预测变量。', 'Standard: residual histogram, residuals vs fitted values, residuals vs predictors.'),
              bi('时间结构：残差时间图、样本 ACF、Ljung–Box 检验。', 'Time structure: residual time plot, sample ACF, Ljung–Box test.'),
              bi('正确顺序：先做残差诊断，再做模型选择；残差不是白噪声说明模型遗漏结构。', 'Correct order: residual diagnostics before model selection; non-white-noise residuals mean the model missed structure.')
            ],
            details: [
              bi('残差若仍显示趋势/季节，考虑补充预测变量或改用 ARMA 误差模型；若异方差，考虑变换。', 'If residuals still show trend/seasonality, add predictors or use ARMA errors; if heteroskedastic, consider transformation.'),
              bi('图形诊断是线索，最终需要结合 Ljung–Box 等联合检验；非拒绝不等于模型正确。', 'Graphical checks are clues; combine them with joint tests such as Ljung–Box. Non-rejection does not prove the model is right.')
            ],
            formulas: [
              f('残差', 'Residual', String.raw`e_t=x_t-\hat x_t`)
            ],
            related: ['kp2-4', 'kp3-1', 'kp7-5']
          },
          {
            id: 'kp3-3',
            title: bi('确定性趋势 vs 随机趋势', 'Deterministic vs Stochastic Trend'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('概念', 'Concept')],
            source: 'Slide 3 · PPT pp.11–12',
            summary: bi('确定性趋势是时间的固定函数，用去趋势；随机趋势含随机过程，用差分。', 'A deterministic trend is a fixed function of time; detrend it. A stochastic trend contains a random process; difference it.'),
            corePoints: [
              bi('确定性趋势 $x_t=\\beta_0+\\beta_1t+\\varepsilon_t$ ⇒ 减去 $\\beta_0+\\beta_1t$ 得平稳余项（去趋势）。', 'Deterministic trend $x_t=\\beta_0+\\beta_1t+\\varepsilon_t$ ⇒ subtract $\\beta_0+\\beta_1t$ for a stationary remainder (detrending).'),
              bi('随机趋势 $x_t=x_{t-1}+\\varepsilon_t$ ⇒ 一阶差分 $\\nabla x_t=\\varepsilon_t$ 平稳。', 'Stochastic trend $x_t=x_{t-1}+\\varepsilon_t$ ⇒ first difference $\\nabla x_t=\\varepsilon_t$ is stationary.'),
              bi('关键区别：冲击是否持续影响未来趋势；对确定性趋势做差分可能引入人为 MA 依赖。', 'Key difference: whether a shock persistently affects the future trend; differencing a deterministic trend may add artificial MA dependence.')
            ],
            details: [
              bi('去趋势需要指定趋势函数并估计参数；差分不需要显式趋势曲线，可同时处理多项式与随机趋势。', 'Detrending requires specifying and estimating a trend function; differencing needs no explicit trend curve and handles polynomial and stochastic trends.'),
              bi('若已知 $\\alpha,\\beta$，去趋势结果 $Z_t-\\alpha-\\beta t=U_t$；一阶差分结果是 $\\beta+\\nabla U_t$，比去趋势多了一个人为的 MA(1) 相关。', 'If $\\alpha,\\beta$ are known, detrending gives $Z_t-\\alpha-\\beta t=U_t$; first differencing gives $\\beta+\\nabla U_t$, adding artificial MA(1) dependence.')
            ],
            formulas: [
              f('去趋势', 'Detrending', String.raw`\text{Detrend: }Z_t-\alpha-\beta t=U_t`),
              f('差分', 'Differencing', String.raw`\text{Difference: }\nabla Z_t=\beta+U_t-U_{t-1}`)
            ],
            related: ['kp2-5', 'kp7-1', 'kp7-4']
          },
          {
            id: 'kp3-4',
            title: bi('平滑：移动平均、核、LOESS、样条', 'Smoothing: MA, Kernel, LOESS, Splines'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('方法', 'Method')],
            source: 'Slide 3 · PPT pp.13–16',
            summary: bi('平滑估计均值趋势-循环：$\\hat m_t=\\sum w_i(t)x_i$；四种方法用不同方式控制平滑度。', 'Smoothing estimates the mean trend-cycle: $\\hat m_t=\\sum w_i(t)x_i$; four methods control smoothness differently.'),
            corePoints: [
              bi('移动平均：对称权重 $a_j=a_{-j}\\ge0$、$\\sum a_j=1$，窗口 $k$ 越大越平滑。', 'Moving average: symmetric weights $a_j=a_{-j}\\ge0$, $\\sum a_j=1$; larger window $k$ is smoother.'),
              bi('核平滑带宽 $b$；LOESS 局部加权回归（span）；平滑样条惩罚 $\\lambda$；参数越大越平滑。', 'Kernel bandwidth $b$; LOESS local weighted regression (span); smoothing splines penalty $\\lambda$; larger parameter = smoother.'),
              bi('平滑 ≠ 预测：中心移动平均用到未来观测，不能用于实时预测。', 'Smoothing ≠ forecasting: a centered moving average uses future observations and cannot be used for real-time forecasting.')
            ],
            details: [
              bi('核平滑按距离 $K((t-i)/b)$ 加权；LOESS 在每个点做局部线性/二次加权回归（允许斜率）；平滑样条惩罚粗糙度。', 'Kernel smoothing uses distance weights $K((t-i)/b)$; LOESS fits local weighted regressions (allowing slope); smoothing splines penalize roughness.'),
              bi('SOI 例：约一年的移动平均/核平滑可去掉季节性，揭示 3–7 年厄尔尼诺循环。', 'SOI example: about a one-year moving average/kernel smoother removes seasonality and reveals 3–7 year El Niño cycles.')
            ],
            formulas: [
              f('线性平滑器', 'Linear smoother', String.raw`\hat m_t=\sum_i w_i(t)x_i`),
              f('移动平均约束', 'Moving-average weights', String.raw`a_j=a_{-j}\ge0,\qquad \sum_j a_j=1`),
              f('平滑样条目标', 'Smoothing spline objective', String.raw`\sum_t(x_t-m_t)^2+\lambda\int (m''(u))^2\,du`)
            ],
            related: ['kp1-2', 'kp3-1', 'kp5-6']
          }
        ]
      },
      {
        id: 'ch4',
        number: '04',
        title: bi('ARMA 模型', 'ARMA Models'),
        short: bi('根、权重与 ACF', 'Roots, Weights & ACF'),
        description: bi('AR/MA/ARMA 定义、因果与可逆、$\\psi$ 权重、ACF 计算与 ACF/PACF 识别。', 'AR/MA/ARMA definitions, causality and invertibility, $\\psi$ weights, ACF computation and identification.'),
        knowledge: [
          {
            id: 'kp4-1',
            title: bi('ARMA(p,q) 定义与算子表示', 'ARMA(p,q) Definition and Operator Form'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('定义', 'Definition')],
            source: 'Slide 4 · PPT pp.1–8',
            summary: bi('$\\phi(B)x_t=\\theta(B)w_t$；AR 用过去观测，MA 用过去冲击；有公因子要先约去。', '$\\phi(B)x_t=\\theta(B)w_t$: AR uses past observations, MA uses past shocks; cancel common factors first.'),
            corePoints: [
              bi('$\\phi(z)=1-\\phi_1z-\\cdots-\\phi_pz^p$，$\\theta(z)=1+\\theta_1z+\\cdots+\\theta_qz^q$（注意 MA 是 $+\\theta$）。', '$\\phi(z)=1-\\phi_1z-\\cdots-\\phi_pz^p$, $\\theta(z)=1+\\theta_1z+\\cdots+\\theta_qz^q$ (MA uses $+\\theta$).'),
              bi('AR(1)：$x_t=\\phi x_{t-1}+w_t$；MA(1)：$x_t=w_t+\\theta w_{t-1}$；ARMA(1,1)：$x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$。', 'AR(1): $x_t=\\phi x_{t-1}+w_t$; MA(1): $x_t=w_t+\\theta w_{t-1}$; ARMA(1,1): $x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$.'),
              bi('参数冗余：$\\phi$ 与 $\\theta$ 有公共因子时不可识别，约去后取最小阶。', 'Parameter redundancy: common factors in $\\phi$ and $\\theta$ make the model unidentifiable; cancel and take the minimal orders.')
            ],
            details: [
              bi('AR 部分影响记忆的持续性；MA 部分影响冲击的短期形状。', 'The AR part controls persistence of memory; the MA part controls the short-run shape of shocks.'),
              bi('例：若 $\\phi(z)$ 与 $\\theta(z)$ 同时含 $(1-0.4z)$，约去得到更小的 ARMA。', 'Example: if $\\phi(z)$ and $\\theta(z)$ share $(1-0.4z)$, cancel it to obtain a smaller ARMA model.')
            ],
            formulas: [
              f('ARMA(p,q)', 'ARMA(p,q)', String.raw`\phi(B)x_t=\theta(B)w_t`),
              f('算子多项式', 'Operator polynomials', String.raw`\phi(B)=1-\phi_1B-\cdots-\phi_pB^p,\qquad \theta(B)=1+\theta_1B+\cdots+\theta_qB^q`),
              f('无公因子', 'No common factor', String.raw`\operatorname{gcd}(\phi(z),\theta(z))=1\quad(\text{no common factor})`)
            ],
            related: ['kp4-2', 'kp4-3', 'kp4-4']
          },
          {
            id: 'kp4-2',
            title: bi('因果性 Causality', 'Causality'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('根条件', 'Root Conditions')],
            source: 'Slide 4 · PPT pp.9–16',
            summary: bi('因果：$x_t$ 可写成当前与过去冲击的绝对可和线性组合；等价于 AR 多项式根全在单位圆外。', 'Causal: $x_t$ is an absolutely summable linear combination of current and past shocks; equivalently all roots of the AR polynomial lie outside the unit circle.'),
            corePoints: [
              bi('$x_t=\\sum_{j\\ge0}\\psi_jw_{t-j}$，$\\sum|\\psi_j|<\\infty$ ⇔ $\\phi(z)=0$ 的根全满足 $|z|>1$。', '$x_t=\\sum_{j\\ge0}\\psi_jw_{t-j}$, $\\sum|\\psi_j|<\\infty$ ⇔ all roots of $\\phi(z)=0$ satisfy $|z|>1$.'),
              bi('AR(1)：$|\\phi|<1$ 因果平稳；$|\\phi|=1$ 随机游走非平稳；$|\\phi|>1$ 有平稳解但非因果（依赖未来冲击）。', 'AR(1): $|\\phi|<1$ causal stationary; $|\\phi|=1$ random walk nonstationary; $|\\phi|>1$ stationary but noncausal (depends on future shocks).'),
              bi('建模要求因果平稳：预测只能用历史信息，不能依赖未来冲击。', 'Modeling requires causal stationarity: forecasts use only past information and cannot depend on future shocks.')
            ],
            details: [
              bi('弱平稳不等于因果平稳；非因果表示虽然可能弱平稳，但无法用截至 $n$ 的观测做可实现的预测。', 'Weak stationarity is not causal stationarity; a noncausal representation may be weakly stationary but cannot produce forecasts based only on observations up to $n$.'),
              bi('复根会给出阻尼振荡；重根会出现多项式因子。', 'Complex roots give damped oscillations; repeated roots introduce polynomial factors.')
            ],
            formulas: [
              f('因果表示', 'Causal representation', String.raw`x_t=\sum_{j\ge0}\psi_j w_{t-j},\qquad \sum|\psi_j|<\infty`),
              f('根条件', 'Root condition', String.raw`\phi(z)=0\ \Rightarrow\ |z|>1\ \text{for all roots}`),
              f('AR(1)', 'AR(1)', String.raw`|\phi|<1\Rightarrow x_t=\sum_{j\ge0}\phi^j w_{t-j}`)
            ],
            related: ['kp2-2', 'kp4-1', 'kp4-3', 'kp4-4']
          },
          {
            id: 'kp4-3',
            title: bi('可逆性 Invertibility', 'Invertibility'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('根条件', 'Root Conditions')],
            source: 'Slide 4 · PPT pp.17–27',
            summary: bi('可逆：$w_t$ 可写成当前与过去观测的绝对可和线性组合；等价于 MA 多项式根全在单位圆外。', 'Invertible: $w_t$ is an absolutely summable linear combination of current and past observations; equivalently all roots of the MA polynomial lie outside the unit circle.'),
            corePoints: [
              bi('$w_t=\\sum_{j\\ge0}\\pi_jx_{t-j}$，$\\sum|\\pi_j|<\\infty$ ⇔ $\\theta(z)=0$ 的根全满足 $|z|>1$。', '$w_t=\\sum_{j\\ge0}\\pi_jx_{t-j}$, $\\sum|\\pi_j|<\\infty$ ⇔ all roots of $\\theta(z)=0$ satisfy $|z|>1$.'),
              bi('MA(1) 中 $\\theta$ 与 $1/\\theta$ 给出相同 ACF；可逆性选出 $|\\theta|<1$ 的唯一表示。', 'In MA(1), $\\theta$ and $1/\\theta$ give the same ACF; invertibility selects the unique representation with $|\\theta|<1$.'),
              bi('可逆性使我们能从观测递推恢复不可观测冲击（估计、预测需要）。', 'Invertibility lets us recover unobserved shocks recursively from observations (needed for estimation and forecasting).')
            ],
            details: [
              bi('例：MA(1) $\\rho(1)=\\theta/(1+\\theta^2)$，$\\theta$ 与 $1/\\theta$ 的 $\\rho(1)$ 相同；要求 $|\\theta|<1$ 消除不可识别。', 'Example: for MA(1), $\\rho(1)=\\theta/(1+\\theta^2)$ is the same for $\\theta$ and $1/\\theta$; requiring $|\\theta|<1$ removes nonidentifiability.'),
              bi('ARMA 模型同时要求因果与可逆以得到唯一、稳定的表示。', 'ARMA models require both causality and invertibility for a unique, stable representation.')
            ],
            formulas: [
              f('可逆表示', 'Invertible representation', String.raw`w_t=\sum_{j\ge0}\pi_j x_{t-j},\qquad \sum|\pi_j|<\infty`),
              f('根条件', 'Root condition', String.raw`\theta(z)=0\ \Rightarrow\ |z|>1\ \text{for all roots}`),
              f('MA(1)', 'MA(1)', String.raw`\rho(1)=\frac{\theta}{1+\theta^2},\qquad |\theta|<1\ \text{(choose invertible root)}`)
            ],
            related: ['kp4-1', 'kp4-2', 'kp6-3']
          },
          {
            id: 'kp4-4',
            title: bi('冲击权重 ψ_j 与递推', 'Shock Weights ψ_j and Recursion'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 4 · PPT pp.28–40',
            summary: bi('把 ARMA 写成因果表示 $x_t=\\sum\\psi_jw_{t-j}$；匹配 $\\phi(B)\\psi(B)=\\theta(B)$ 的系数求 $\\psi_j$。', 'Write the causal representation $x_t=\\sum\\psi_jw_{t-j}$; match coefficients in $\\phi(B)\\psi(B)=\\theta(B)$ to find $\\psi_j$.'),
            corePoints: [
              bi('$\\psi_0=1$；$\\psi_1=\\phi_1+\\theta_1$；$j\\ge\\max(p,q+1)$ 时 $\\psi_j=\\phi_1\\psi_{j-1}+\\cdots+\\phi_p\\psi_{j-p}$。', '$\\psi_0=1$; $\\psi_1=\\phi_1+\\theta_1$; for $j\\ge\\max(p,q+1)$, $\\psi_j=\\phi_1\\psi_{j-1}+\\cdots+\\phi_p\\psi_{j-p}$.'),
              bi('AR(1)：$\\psi_j=\\phi^j$；MA(1)：$\\psi_0=1,\\psi_1=\\theta$，其余 0；ARMA(1,1)：$\\psi_j=(\\phi+\\theta)\\phi^{j-1}\\ (j\\ge1)$。', 'AR(1): $\\psi_j=\\phi^j$; MA(1): $\\psi_0=1$, $\\psi_1=\\theta$, else 0; ARMA(1,1): $\\psi_j=(\\phi+\\theta)\\phi^{j-1}\\ (j\\ge1)$.'),
              bi('$\\psi_j$ 描述冲击的传播；与 ACF 的 $\\rho(j)$ 不同，后者还受整体方差归一化与 MA 初始形状影响。', '$\\psi_j$ describes shock propagation; it differs from ACF $\\rho(j)$, which also reflects variance normalization and the initial MA shape.')
            ],
            details: [
              bi('计算 $\\psi$ 是求 ACF 与 MSPE 的基础：$\\gamma(h)=\\sigma_w^2\\sum\\psi_j\\psi_{j+h}$，$P=\\sigma_w^2\\sum\\psi_j^2$。', 'Computing $\\psi$ is the basis for ACF and MSPE: $\\gamma(h)=\\sigma_w^2\\sum\\psi_j\\psi_{j+h}$, $P=\\sigma_w^2\\sum\\psi_j^2$.'),
              bi('初始几个 $\\psi$ 直接匹配系数；之后由 AR 递推决定。', 'The first few $\\psi$ values match coefficients directly; later ones follow the AR recursion.')
            ],
            formulas: [
              f('系数匹配', 'Coefficient matching', String.raw`\phi(B)\psi(B)=\theta(B),\qquad \psi_0=1`),
              f('ARMA(1,1)', 'ARMA(1,1)', String.raw`\psi_j=(\phi+\theta)\phi^{j-1}\quad(j\ge1)`),
              f('AR(1)', 'AR(1)', String.raw`\psi_j=\phi^j`)
            ],
            related: ['kp4-2', 'kp4-5', 'kp5-4']
          },
          {
            id: 'kp4-5',
            title: bi('ACF 计算：两条路径与初始滞后', 'Computing ACF: Two Routes and Initial Lags'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 4 · PPT pp.41–52',
            summary: bi('路径一 $\\gamma(h)=\\sigma_w^2\\sum\\psi_j\\psi_{j+h}$；路径二对模型乘 $x_{t-h}$ 取期望再递推。', 'Route 1: $\\gamma(h)=\\sigma_w^2\\sum\\psi_j\\psi_{j+h}$; Route 2: multiply the model by $x_{t-h}$, take expectations, then recurse.'),
            corePoints: [
              bi('当 $h>\\max(p,q)$（常用 $h>q$ 且 $h\\ge p$）时 $\\gamma(h)=\\sum\\phi_k\\gamma(h-k)$ 齐次递推。', 'For $h>\\max(p,q)$ (often $h>q$ and $h\\ge p$), the homogeneous recursion holds: $\\gamma(h)=\\sum\\phi_k\\gamma(h-k)$.'),
              bi('初始滞后 $h\\le q$ 必须保留 $\\theta\\sigma_w^2$ 交叉项，不能直接套齐次递推。', 'Initial lags $h\\le q$ retain the $\\theta\\sigma_w^2$ cross term; do not apply the homogeneous recursion directly.'),
              bi('ARMA(1,1)：$\\gamma(0)=\\frac{1+2\\phi\\theta+\\theta^2}{1-\\phi^2}\\sigma_w^2$；$\\gamma(1)=\\phi\\gamma(0)+\\theta\\sigma_w^2$；$\\gamma(h)=\\phi\\gamma(h-1)\\ (h\\ge2)$。', 'ARMA(1,1): $\\gamma(0)=\\frac{1+2\\phi\\theta+\\theta^2}{1-\\phi^2}\\sigma_w^2$; $\\gamma(1)=\\phi\\gamma(0)+\\theta\\sigma_w^2$; $\\gamma(h)=\\phi\\gamma(h-1)\\ (h\\ge2)$.')
            ],
            details: [
              bi('MA($q$)：$\\gamma(h)=\\sigma_w^2\\sum_{j=0}^{q-h}\\theta_j\\theta_{j+h}$（$0\\le h\\le q$，$\\theta_0=1$），$h>q$ 时 $\\gamma(h)=0$。', 'MA($q$): $\\gamma(h)=\\sigma_w^2\\sum_{j=0}^{q-h}\\theta_j\\theta_{j+h}$ ($0\\le h\\le q$, $\\theta_0=1$), and $\\gamma(h)=0$ for $h>q$.'),
              bi('AR(2)：$\\rho(1)=\\phi_1/(1-\\phi_2)$，$\\rho(2)=\\phi_1\\rho(1)+\\phi_2$，$h\\ge2$ 时 $\\rho(h)=\\phi_1\\rho(h-1)+\\phi_2\\rho(h-2)$。', 'AR(2): $\\rho(1)=\\phi_1/(1-\\phi_2)$, $\\rho(2)=\\phi_1\\rho(1)+\\phi_2$, and $\\rho(h)=\\phi_1\\rho(h-1)+\\phi_2\\rho(h-2)$ for $h\\ge2$.'),
              bi('ARMA(2,1) 要先联立 $\\gamma(0)$、$\\gamma(1)$ 的方程，再用 $h\\ge2$ 递推；这是作业常见综合题。', 'For ARMA(2,1), first solve the $\\gamma(0),\\gamma(1)$ system, then recurse for $h\\ge2$; this is a common homework synthesis problem.')
            ],
            formulas: [
              f('两条路径', 'Two routes', String.raw`\gamma(h)=\sigma_w^2\sum_{j\ge0}\psi_j\psi_{j+h}`),
              f('齐次递推条件', 'Homogeneous recursion', String.raw`\gamma(h)=\sum_{k=1}^{p}\phi_k\gamma(h-k)\qquad(h>q,\ h\ge p)`),
              f('MA(q)', 'MA(q)', String.raw`\gamma(h)=\sigma_w^2\sum_{j=0}^{q-h}\theta_j\theta_{j+h}\quad(\theta_0=1)`),
              f('ARMA(1,1)', 'ARMA(1,1)', String.raw`\begin{aligned}
\gamma(0)&=\frac{1+2\phi\theta+\theta^2}{1-\phi^2}\sigma_w^2\\
\gamma(1)&=\phi\gamma(0)+\theta\sigma_w^2\\
\gamma(h)&=\phi\gamma(h-1)\quad(h\ge2)
\end{aligned}`)
            ],
            related: ['kp4-4', 'kp4-6', 'kp2-1']
          },
          {
            id: 'kp4-6',
            title: bi('ACF/PACF 识别模型', 'Model Identification with ACF/PACF'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('识别', 'Identification')],
            source: 'Slide 4 · PPT pp.48–53',
            summary: bi('AR($p$)：ACF 拖尾、PACF 在 $p$ 后截尾；MA($q$)：ACF 在 $q$ 后截尾、PACF 拖尾；ARMA：均拖尾。', 'AR($p$): ACF tails off, PACF cuts off after $p$; MA($q$): ACF cuts off after $q$, PACF tails off; ARMA: both tail off.'),
            corePoints: [
              bi('PACF lag $h$ 是 $h$ 阶线性预测的最后一个系数 $\\phi_{hh}$；剔除中间滞后后 $x_t$ 与 $x_{t-h}$ 的偏相关。', 'PACF at lag $h$ is the last coefficient $\\phi_{hh}$ of the order-$h$ linear predictor: partial correlation between $x_t$ and $x_{t-h}$ after removing intermediate lags.'),
              bi('样本 ACF/PACF 不会精确截尾，只是候选线索；需结合残差诊断与信息准则。', 'Sample ACF/PACF do not cut off exactly; they are clues, to be combined with residual diagnostics and information criteria.'),
              bi('常见综合识别：从 ACF/PACF 形态提出候选 → 估计 → 残差白噪声检验 → AIC/BIC 比较。', 'Typical synthesis: propose candidates from ACF/PACF → estimate → residual whiteness checks → compare AIC/BIC.')
            ],
            details: [
              bi('AR($p$) 的 PACF 在 lag $p$ 后为零；MA($q$) 的 ACF 在 lag $q$ 后为零；ARMA($p,q$) 两者都拖尾（初始滞后可能特殊）。', 'AR($p$) PACF is zero after lag $p$; MA($q$) ACF is zero after lag $q$; ARMA($p,q$) both tail off (initial lags may be special).'),
              bi('例：ACF 在 lag 1 后截尾、PACF 拖尾 → MA(1)；PACF 在 lag 2 截尾、ACF 拖尾 → AR(2)。', 'Example: ACF cuts off after lag 1 with PACF tailing off → MA(1); PACF cuts off at lag 2 with ACF tailing off → AR(2).')
            ],
            formulas: [
              f('识别表', 'Identification table', String.raw`\begin{array}{c|cc}
 & \text{ACF} & \text{PACF}\\ \hline
\text{AR}(p) & \text{tails off} & \text{cuts off at }p\\
\text{MA}(q) & \text{cuts off at }q & \text{tails off}\\
\text{ARMA}(p,q) & \text{tails off} & \text{tails off}
\end{array}`)
            ],
            related: ['kp4-5', 'kp6-2', 'kp1-4']
          }
        ]
      },
      {
        id: 'ch5',
        number: '05',
        title: bi('预测', 'Forecasting'),
        short: bi('BLP、递推与区间', 'BLP, Recursion & Intervals'),
        description: bi('有限历史 BLP、Durbin–Levinson、innovations、完整/截断预测、MSPE 与区间。', 'Finite-history BLP, Durbin–Levinson, innovations, complete/truncated forecasts, MSPE and intervals.'),
        knowledge: [
          {
            id: 'kp5-1',
            title: bi('预测记号与基准预测', 'Forecast Notation and Benchmarks'),
            core: false,
            tags: [bi('基础', 'Basics'), bi('概念', 'Concept')],
            source: 'Slide 5 · PPT pp.1–5',
            summary: bi('$x_{n+m}^n$：起点 $n$、horizon $m$、目标时刻 $n+m$；有效预测只用起点时可得信息。', '$x_{n+m}^n$: origin $n$, horizon $m$, target time $n+m$; a valid forecast uses only information available at the origin.'),
            corePoints: [
              bi('基准预测：mean $\\bar x_n$；naive $x_n$；seasonal naive $x_{n+m-km}$；drift $x_n+m(x_n-x_1)/(n-1)$。', 'Benchmark forecasts: mean $\\bar x_n$; naive $x_n$; seasonal naive $x_{n+m-km}$; drift $x_n+m(x_n-x_1)/(n-1)$.'),
              bi('基准让预测比较有意义；选择应反映序列特征与 horizon。', 'Benchmarks make forecast comparisons meaningful; choice should reflect series features and horizon.'),
              bi('有效预测禁止使用起点 $n$ 之后的信息（no look-ahead）。', 'Valid forecasts forbid using information after origin $n$ (no look-ahead).')
            ],
            details: [
              bi('不同 horizon：naive 对所有 $m$ 都给 $x_n$；drift 给出直线趋势；seasonal naive 用同季节最近值。', 'Across horizons: naive gives $x_n$ for all $m$; drift gives a linear trend; seasonal naive uses the most recent same-season value.')
            ],
            formulas: [
              f('记号', 'Notation', String.raw`x_{n+m}^n:\quad n=\text{origin},\ m=\text{horizon},\ n+m=\text{target}`),
              f('四种基准', 'Four benchmarks', String.raw`\begin{aligned}
\text{Mean: }&\bar x_n\\
\text{Naive: }&x_n\\
\text{Seasonal naive: }&x_{n+m-km}\\
\text{Drift: }&x_n+m\frac{x_n-x_1}{n-1}
\end{aligned}`)
            ],
            related: ['kp5-2', 'kp5-5']
          },
          {
            id: 'kp5-2',
            title: bi('最优预测与最佳线性预测 BLP', 'Optimal Prediction and Best Linear Predictor'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('矩阵', 'Matrix')],
            source: 'Slide 5 · PPT pp.6–14',
            summary: bi('MSE 最优预测是条件均值；有限历史下 BLP 解 $\\Gamma a=c$，MSPE $=\\gamma(0)-c^\\top\\Gamma^{-1}c$。', 'The MSE-optimal forecast is the conditional mean; with finite history the BLP solves $\\Gamma a=c$ with MSPE $=\\gamma(0)-c^\\top\\Gamma^{-1}c$.'),
            corePoints: [
              bi('高斯过程下 BLP = 条件均值；一般情况下 BLP 是所有仿射预测中 MSPE 最小者。', 'Under Gaussianity BLP = conditional mean; in general BLP minimizes MSPE among all affine predictors.'),
              bi('预测方程：$E[(x_{n+m}-x_{n+m}^n)x_k]=0$，$k=1,\\dots,n$（误差与每个历史观测正交）。', 'Prediction equations: $E[(x_{n+m}-x_{n+m}^n)x_k]=0$, $k=1,\\dots,n$ (forecast error orthogonal to every historical observation).'),
              bi('中心化：$x=(x_n,\\dots,x_1)^\\top$，$\\Gamma=\\operatorname{Cov}(x,x)$，$c=\\operatorname{Cov}(x,x_{n+m})$；$a=\\Gamma^{-1}c$，$P=\\gamma(0)-c^\\top\\Gamma^{-1}c$。', 'Centered: $x=(x_n,\\dots,x_1)^\\top$, $\\Gamma=\\operatorname{Cov}(x,x)$, $c=\\operatorname{Cov}(x,x_{n+m})$; $a=\\Gamma^{-1}c$, $P=\\gamma(0)-c^\\top\\Gamma^{-1}c$.')
            ],
            details: [
              bi('非零均值时先中心化再预测，最后加回均值。', 'With nonzero mean, center first, forecast, then add the mean back.'),
              bi('矩阵公式同样适用于不相邻观测（构建实际协方差矩阵）。MSPE 是无条件均方误差；联合高斯下等于条件方差。', 'The matrix formula also works for nonconsecutive observations (build the actual covariance matrix). MSPE is unconditional; under joint Gaussianity it equals conditional variance.')
            ],
            formulas: [
              f('MSE 最优', 'MSE-optimal forecast', String.raw`x_{n+m}^n=E[x_{n+m}\mid x_{1:n}]`),
              f('BLP 方程', 'BLP equations', String.raw`\begin{aligned}
\Gamma a&=c,\qquad x_{n+m}^n=a^\top x\\
P_{n+m}^n&=\gamma(0)-c^\top\Gamma^{-1}c
\end{aligned}`),
              f('正交性', 'Orthogonality', String.raw`E[(x_{n+m}-x_{n+m}^n)x_k]=0,\quad k=1,\dots,n`)
            ],
            related: ['kp5-1', 'kp5-3', 'kp5-4']
          },
          {
            id: 'kp5-3',
            title: bi('Durbin–Levinson 与 Innovations 算法', 'Durbin–Levinson and Innovations Algorithms'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('递推', 'Recursion')],
            source: 'Slide 5 · PPT pp.15–29',
            summary: bi('Durbin–Levinson 递推求一步预测系数与 PACF；Innovations 算法把观测正交化后再预测。', 'Durbin–Levinson recursively finds one-step prediction coefficients and PACF; the innovations algorithm orthogonalizes observations before forecasting.'),
            corePoints: [
              bi('Durbin–Levinson：由 $\\rho$ 递推 $\\phi_{nn}$ 与 $\\phi_{nk}$；最后一个系数 $\\phi_{nn}$ 是 lag $n$ 的样本 PACF。', 'Durbin–Levinson: recursively compute $\\phi_{nn}$ and $\\phi_{nk}$ from $\\rho$; the last coefficient $\\phi_{nn}$ is the lag-$n$ sample PACF.'),
              bi('$P_{n+1}^n=P_n^{n-1}(1-\\phi_{nn}^2)$，$P_1^0=\\gamma(0)$。', '$P_{n+1}^n=P_n^{n-1}(1-\\phi_{nn}^2)$, $P_1^0=\\gamma(0)$.'),
              bi('Innovations：$u_t=x_t-x_t^{t-1}$，$v_t=\\operatorname{Var}(u_t)$；$x_{n+m}^n=\\sum\\operatorname{Cov}(x_{n+m},u_j)/v_j\\cdot u_j$。', 'Innovations: $u_t=x_t-x_t^{t-1}$, $v_t=\\operatorname{Var}(u_t)$; $x_{n+m}^n=\\sum\\operatorname{Cov}(x_{n+m},u_j)/v_j\\cdot u_j$.')
            ],
            details: [
              bi('Durbin–Levinson 公式：$\\phi_{nn}=\\frac{\\rho(n)-\\sum\\phi_{n-1,k}\\rho(n-k)}{1-\\sum\\phi_{n-1,k}\\rho(k)}$；$\\phi_{nk}=\\phi_{n-1,k}-\\phi_{nn}\\phi_{n-1,n-k}$。', 'Durbin–Levinson formulas: $\\phi_{nn}=\\frac{\\rho(n)-\\sum_{k=1}^{n-1}\\phi_{n-1,k}\\rho(n-k)}{1-\\sum_{k=1}^{n-1}\\phi_{n-1,k}\\rho(k)}$; $\\phi_{nk}=\\phi_{n-1,k}-\\phi_{nn}\\phi_{n-1,n-k}$.'),
              bi('Innovations 是相互正交的，且张成与观测相同的线性空间；有限历史 innovations 一般不等同于 ARMA 的冲击 $w_t$。', 'Innovations are mutually orthogonal and span the same linear space as the observations; finite-history innovations are generally not the ARMA shocks $w_t$.')
            ],
            formulas: [
              f('Durbin–Levinson', 'Durbin–Levinson', String.raw`\begin{aligned}
\phi_{nn}&=\frac{\rho(n)-\sum_{k=1}^{n-1}\phi_{n-1,k}\rho(n-k)}{1-\sum_{k=1}^{n-1}\phi_{n-1,k}\rho(k)}\\
\phi_{nk}&=\phi_{n-1,k}-\phi_{nn}\phi_{n-1,n-k}\\
P_{n+1}^n&=P_n^{n-1}(1-\phi_{nn}^2)
\end{aligned}`),
              f('Innovations 预测', 'Innovations forecast', String.raw`u_t=x_t-x_t^{t-1},\qquad v_t=\operatorname{Var}(u_t)`),
              f('组合预测', 'Forecast combination', String.raw`x_{n+m}^n=\sum_{j=1}^{n}\frac{\operatorname{Cov}(x_{n+m},u_j)}{v_j}\,u_j`)
            ],
            related: ['kp5-2', 'kp6-2', 'kp4-6']
          },
          {
            id: 'kp5-4',
            title: bi('完整历史与截断预测、MSPE', 'Complete vs Truncated History and MSPE'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('MSPE', 'MSPE')],
            source: 'Slide 5 · PPT pp.30–48',
            summary: bi('完整历史下因果可逆 ARMA 的未来冲击取 0，误差只含未来冲击；截断预测按题目初始化，是近似。', 'With complete history, future shocks in a causal invertible ARMA are set to 0 and the error contains only future shocks; truncated forecasts initialize as instructed and are approximate.'),
            corePoints: [
              bi('完整历史：$x_{n+m}-x_{n+m}^n=\\sum_{j=0}^{m-1}\\psi_jw_{n+m-j}$，$P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$。', 'Complete history: $x_{n+m}-x_{n+m}^n=\\sum_{j=0}^{m-1}\\psi_jw_{n+m-j}$, $P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$.'),
              bi('一步 MSPE $=\\sigma_w^2$（$\\psi_0=1$）；多步逐渐增大并趋于 $\\gamma(0)$（平稳情形）。', 'One-step MSPE $=\\sigma_w^2$ ($\\psi_0=1$); it grows with horizon and tends to $\\gamma(0)$ in the stationary case.'),
              bi('截断预测：把不可得的过去观测/冲击按题目指定初始化（如 0），逐步反推冲击再前推；它是一般近似，不一定等于有限历史精确 BLP。', 'Truncated forecast: initialize unavailable past observations/shocks as instructed (often 0), recursively recover shocks, then forecast forward; it is generally an approximation, not necessarily the exact finite-history BLP.')
            ],
            details: [
              bi('ARMA(1,1) 一步：$x_{n+1}^n=\\phi x_n+\\theta w_n$；完整历史 $w_n$ 由可逆递推恢复。', 'ARMA(1,1) one-step: $x_{n+1}^n=\\phi x_n+\\theta w_n$; with complete history $w_n$ is recovered by invertible recursion.'),
              bi('有限历史 BLP 用 $\\Gamma a=c$ 是精确的；用截断 ARMA 递推是另一种计算方式，题目会说明初始化。', 'Finite-history BLP via $\\Gamma a=c$ is exact; truncated ARMA recursion is another computational method whose initialization is specified in the question.')
            ],
            formulas: [
              f('完整历史预测误差与 MSPE', 'Complete-history error and MSPE', String.raw`\begin{aligned}
x_{n+m}-x_{n+m}^n&=\sum_{j=0}^{m-1}\psi_j w_{n+m-j}\\
P_{n+m}^n&=\sigma_w^2\sum_{j=0}^{m-1}\psi_j^2
\end{aligned}`),
              f('一步 ARMA(1,1)', 'One-step ARMA(1,1)', String.raw`x_{n+1}^n=\phi x_n+\theta w_n,\qquad P_{n+1}^n=\sigma_w^2`)
            ],
            related: ['kp4-4', 'kp5-2', 'kp5-5']
          },
          {
            id: 'kp5-5',
            title: bi('AR(p) 一步与多步预测', 'One-step and Multi-step AR(p) Forecasts'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('递推', 'Recursion')],
            source: 'Slide 5 · PPT pp.33–40',
            summary: bi('AR($p$) 一步用最后 $p$ 个观测；多步固定起点递归代换。', 'AR($p$) one-step uses the last $p$ observations; multi-step forecasts substitute recursively at a fixed origin.'),
            corePoints: [
              bi('一步（$n\\ge p$）：$x_{n+1}^n=\\sum_{j=1}^p\\phi_jx_{n+1-j}$，$P_{n+1}^n=\\sigma_w^2$。', 'One-step ($n\\ge p$): $x_{n+1}^n=\\sum_{j=1}^p\\phi_jx_{n+1-j}$, $P_{n+1}^n=\\sigma_w^2$.'),
              bi('多步：把已预测的未来值代回；$x_{n+2}^n=\\phi_1x_{n+1}^n+\\phi_2x_n+\\cdots+\\phi_px_{n+2-p}$。', 'Multi-step: substitute forecast values back; $x_{n+2}^n=\\phi_1x_{n+1}^n+\\phi_2x_n+\\cdots+\\phi_px_{n+2-p}$.'),
              bi('递归代换只对线性预测方程有效；非线性项不满足。', 'Recursive substitution works only for linear prediction equations; nonlinear terms do not satisfy it.')
            ],
            details: [
              bi('更早观测不增加一步线性预测信息（AR($p$) 的马尔可夫性）；但多步预测误差方差逐步累积。', 'Earlier observations add no one-step linear information (Markov property of AR($p$)); multi-step forecast error variance accumulates.'),
              bi('AR(1)：$x_{n+m}^n=\\mu+\\phi^m(x_n-\\mu)$，$P_{n+m}^n=\\sigma_w^2(1-\\phi^{2m})/(1-\\phi^2)$。', 'AR(1): $x_{n+m}^n=\\mu+\\phi^m(x_n-\\mu)$, $P_{n+m}^n=\\sigma_w^2(1-\\phi^{2m})/(1-\\phi^2)$.')
            ],
            formulas: [
              f('AR(p) 一步', 'AR(p) one-step', String.raw`x_{n+1}^n=\sum_{j=1}^{p}\phi_j x_{n+1-j},\qquad P_{n+1}^n=\sigma_w^2`),
              f('AR(1) 多步', 'AR(1) multi-step', String.raw`\begin{aligned}
x_{n+m}^n&=\mu+\phi^m(x_n-\mu)\\
P_{n+m}^n&=\sigma_w^2\frac{1-\phi^{2m}}{1-\phi^2}
\end{aligned}`)
            ],
            related: ['kp5-4', 'kp5-6']
          },
          {
            id: 'kp5-6',
            title: bi('预测区间与预测评估', 'Prediction Intervals and Forecast Evaluation'),
            core: false,
            tags: [bi('区间', 'Intervals'), bi('评估', 'Evaluation')],
            source: 'Slide 5 · PPT pp.49–56',
            summary: bi('高斯近似区间 $\\hat x\\pm1.96\\sqrt P$；评估要同起点、同 horizon，并避免未来信息泄漏。', 'Gaussian approximate interval $\\hat x\\pm1.96\\sqrt P$; evaluate at the same origin and horizon, avoiding look-ahead leakage.'),
            corePoints: [
              bi('预测 = 点预测 + 不确定性；区间随 horizon 变宽（平稳序列趋于 $\\gamma(0)$ 宽度）。', 'Forecast = point forecast + uncertainty; intervals widen with horizon (toward the $\\gamma(0)$ width in stationary series).'),
              bi('RMSE/MAE 衡量点预测；区间覆盖率与宽度衡量不确定性校准。', 'RMSE/MAE measure point accuracy; interval coverage and width measure uncertainty calibration.'),
              bi('Rolling-origin 评估：每个起点只用当时可得信息；不能用未来观测拟合早期预测。', 'Rolling-origin evaluation uses only information available at each origin; never fit an early-origin forecast with future observations.')
            ],
            details: [
              bi('高斯下 $x_{n+m}\\mid\\mathcal F_n$ 近似正态，95% PI $=$ 点预测 $\\pm1.96\\sqrt{P_{n+m}^n}$；小样本或参数近边界时需谨慎。', 'Under Gaussianity $x_{n+m}\\mid\\mathcal F_n$ is approximately normal; 95% PI $=$ point forecast $\\pm1.96\\sqrt{P_{n+m}^n}$; be careful in small samples or near parameter boundaries.'),
              bi('评估模型时应与基准预测比较，并在相同 held-out 期间、相同起点/horizon 下比较。', 'Compare models with benchmark forecasts on the same held-out period, same origins, and same horizons.')
            ],
            formulas: [
              f('95% 预测区间', '95% prediction interval', String.raw`x_{n+m}^n\pm1.96\sqrt{P_{n+m}^n}`),
              f('误差指标', 'Error metrics', String.raw`\operatorname{RMSE}=\sqrt{\operatorname{mean}(e_t^2)},\qquad \operatorname{MAE}=\operatorname{mean}(|e_t|)`)
            ],
            related: ['kp5-2', 'kp5-4', 'kp3-4']
          }
        ]
      },
      {
        id: 'ch6',
        number: '06',
        title: bi('参数估计', 'Estimation'),
        short: bi('MoM、ML 与 CLS', 'MoM, ML & CLS'),
        description: bi('Yule–Walker、MA(1) 矩估计困难、Gaussian ML/ULS/CLS、渐近 CI 与过拟合。', 'Yule–Walker, MA(1) moment difficulty, Gaussian ML/ULS/CLS, asymptotic CIs and overfitting.'),
        knowledge: [
          {
            id: 'kp6-1',
            title: bi('估计路线与设定', 'Estimation Roadmap and Setup'),
            core: false,
            tags: [bi('基础', 'Basics'), bi('流程', 'Workflow')],
            source: 'Slide 6 · PPT pp.1–4',
            summary: bi('估计三步：选准则 → 计算估计 → 评估不确定性；观测来自因果可逆可识别 ARMA($p,q$)。', 'Three steps: choose a criterion → compute the estimate → assess uncertainty; observations come from a causal, invertible, identifiable ARMA($p,q$).'),
            corePoints: [
              bi('待估参数：$\\mu,\\phi_1,\\dots,\\phi_p,\\theta_1,\\dots,\\theta_q,\\sigma_w^2$；阶数 $p,q$ 已知。', 'Unknown parameters: $\\mu,\\phi_1,\\dots,\\phi_p,\\theta_1,\\dots,\\theta_q,\\sigma_w^2$; orders $p,q$ known.'),
              bi('高斯似然假设 $w_t\\stackrel{iid}{\\sim}N(0,\\sigma_w^2)$；大样本理论还需参数在内点、正则条件。', 'Gaussian likelihood assumes $w_t\\stackrel{iid}{\\sim}N(0,\\sigma_w^2)$; large-sample theory also requires interior parameters and regularity conditions.'),
              bi('均值处理：按方法同时估计；推导时常先中心化。', 'Mean handling: estimate jointly by the chosen method; derivations often center the process first.')
            ],
            details: [
              bi('准则：矩匹配（MoM）、最大化高斯似然（ML）、最小化平方和（LS）。计算：线性方程或数值优化。', 'Criteria: moment matching (MoM), maximizing Gaussian likelihood (ML), minimizing sum of squares (LS). Computation: linear equations or numerical optimization.'),
              bi('不确定性：大样本次序分布与置信区间；短样本或参数近边界可能不准。', 'Uncertainty: large-sample asymptotic distribution and confidence intervals; may be inaccurate in short samples or near boundaries.')
            ],
            formulas: [],
            related: ['kp6-2', 'kp6-4', 'kp6-6']
          },
          {
            id: 'kp6-2',
            title: bi('矩估计与 Yule–Walker', 'Method of Moments and Yule–Walker'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 6 · PPT pp.5–13',
            summary: bi('用样本矩替换总体矩；AR($p$) 的矩方程是 Yule–Walker 线性方程组，样本 PACF 给出最后一系数。', 'Replace population moments by sample moments; AR($p$) moment equations are the linear Yule–Walker system, and sample PACF is the last coefficient.'),
            corePoints: [
              bi('AR($p$)：$\\Gamma_p\\phi=\\gamma_p$，$\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$；样本版 $\\hat\\phi=\\hat\\Gamma_p^{-1}\\hat\\gamma_p$。', 'AR($p$): $\\Gamma_p\\phi=\\gamma_p$, $\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$; sample version $\\hat\\phi=\\hat\\Gamma_p^{-1}\\hat\\gamma_p$.'),
              bi('相关矩阵版：$\\hat\\phi=\\hat R_p^{-1}\\hat\\rho_p$，$\\hat\\sigma_w^2=\\hat\\gamma(0)(1-\\hat\\rho_p^\\top\\hat R_p^{-1}\\hat\\rho_p)$。', 'Correlation version: $\\hat\\phi=\\hat R_p^{-1}\\hat\\rho_p$, $\\hat\\sigma_w^2=\\hat\\gamma(0)(1-\\hat\\rho_p^\\top\\hat R_p^{-1}\\hat\\rho_p)$.'),
              bi('$h$ 阶 Yule–Walker 解的最后一个系数是 lag $h$ 样本 PACF；真实 AR($p$) 的总体 $\\phi_{hh}=0\\ (h>p)$，样本参考限 $\\pm1.96/\\sqrt n$。', 'The last coefficient of the order-$h$ Yule–Walker solution is the lag-$h$ sample PACF; for true AR($p$), population $\\phi_{hh}=0\\ (h>p)$, sample reference limits $\\pm1.96/\\sqrt n$.')
            ],
            details: [
              bi('Yule–Walker 与预测 BLP 共用协方差方程：只是把总体矩换成样本矩。', 'Yule–Walker and BLP share the same covariance equations; estimation just replaces population moments with sample moments.'),
              bi('计算可用矩阵求逆或 Durbin–Levinson 递推；AR 矩方程线性，便于求解；MA/ARMA 会出现非线性。', 'Solve by matrix inverse or Durbin–Levinson recursion; AR moment equations are linear, while MA/ARMA equations are nonlinear.')
            ],
            formulas: [
              f('Yule–Walker', 'Yule–Walker', String.raw`\Gamma_p\varphi=\gamma_p,\qquad \sigma_w^2=\gamma(0)-\varphi^\top\gamma_p`),
              f('样本估计', 'Sample estimators', String.raw`\hat\varphi=\hat\Gamma_p^{-1}\hat\gamma_p,\qquad \hat\sigma_w^2=\hat\gamma(0)-\hat\varphi^\top\hat\gamma_p`),
              f('样本 PACF 参考限', 'Sample PACF limits', String.raw`h>p:\quad \hat\phi_{hh}\approx N(0,1/n),\qquad \pm\frac{1.96}{\sqrt n}`)
            ],
            related: ['kp4-5', 'kp5-3', 'kp6-3']
          },
          {
            id: 'kp6-3',
            title: bi('MA(1) 矩估计的困难', 'Difficulty of MA(1) Moment Estimation'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('非线性', 'Nonlinear')],
            source: 'Slide 6 · PPT pp.14–18',
            summary: bi('MA(1) 的 $\\rho(1)=\\theta/(1+\\theta^2)=r$ 是非线性方程；可能无实根，且根接近 $\\pm1$ 时极不稳定。', 'For MA(1), $\\rho(1)=\\theta/(1+\\theta^2)=r$ is nonlinear; it may have no real root, and roots near $\\pm1$ are unstable.'),
            corePoints: [
              bi('解 $r\\theta^2-\\theta+r=0$，判别式 $1-4r^2$。', 'Solve $r\\theta^2-\\theta+r=0$ with discriminant $1-4r^2$.'),
              bi('$|r|>1/2$：无实根；$|r|=1/2$：$\\theta=\\pm1$ 不可逆边界；$0<r<1/2$：可逆根 $\\theta=(1-\\sqrt{1-4r^2})/(2r)$。', '$|r|>1/2$: no real root; $|r|=1/2$: $\\theta=\\pm1$ at the noninvertible boundary; $0<r<1/2$: invertible root $\\theta=(1-\\sqrt{1-4r^2})/(2r)$.'),
              bi('$d\\theta/d\\rho=(1+\\theta^2)^2/(1-\\theta^2)$ 在 $|\\theta|\\to1$ 时爆炸：MoM 可能低效，甚至无解 ⇒ 动机：MLE。', '$d\\theta/d\\rho=(1+\\theta^2)^2/(1-\\theta^2)$ explodes as $|\\theta|\\to1$: MoM can be inefficient or fail, motivating MLE.')
            ],
            details: [
              bi('非线性来源：MA($q$) 的 $\\gamma(h)=\\sigma_w^2\\sum\\theta_j\\theta_{j+h}$ 是系数的乘积。', 'Source of nonlinearity: for MA($q$), $\\gamma(h)=\\sigma_w^2\\sum\\theta_j\\theta_{j+h}$ is a product of coefficients.'),
              bi('MA(1) 有两个根 $\\theta$ 和 $1/\\theta$ 给出相同 ACF；应选可逆根 $|\\theta|<1$。', 'The two roots $\\theta$ and $1/\\theta$ give the same ACF; choose the invertible root $|\\theta|<1$.')
            ],
            formulas: [
              f('MA(1) 矩方程', 'MA(1) moment equation', String.raw`\rho(1)=\frac{\theta}{1+\theta^2}=r\ \Rightarrow\ r\theta^2-\theta+r=0,\qquad \text{discriminant }1-4r^2`),
              f('可逆根', 'Invertible root', String.raw`\theta=\frac{1-\sqrt{1-4r^2}}{2r},\qquad |\theta|<1`)
            ],
            related: ['kp4-3', 'kp6-2', 'kp6-4']
          },
          {
            id: 'kp6-4',
            title: bi('高斯极大似然 Exact ML', 'Gaussian Maximum Likelihood'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('似然', 'Likelihood')],
            source: 'Slide 6 · PPT pp.19–25',
            summary: bi('用一步预测条件分布构造联合似然；对给定参数计算 $e_t$、$r_t$，剖面掉 $\\sigma_w^2$ 后最小化 $J(\\eta)$。', 'Build the joint likelihood from one-step conditional distributions; given parameters compute $e_t,r_t$, profile out $\\sigma_w^2$, and minimize $J(\\eta)$.'),
            corePoints: [
              bi('$x_t\\mid x_{1:t-1}\\sim N(x_t^{t-1}(\\eta),\\sigma_w^2r_t(\\beta))$，$e_t=x_t-x_t^{t-1}$。', '$x_t\\mid x_{1:t-1}\\sim N(x_t^{t-1}(\\eta),\\sigma_w^2r_t(\\beta))$, $e_t=x_t-x_t^{t-1}$.'),
              bi('负对数似然：$-2\\ell=C+n\\log\\sigma_w^2+\\sum\\log r_t+S/\\sigma_w^2$，$S=\\sum e_t^2/r_t$。', 'Negative log-likelihood: $-2\\ell=C+n\\log\\sigma_w^2+\\sum\\log r_t+S/\\sigma_w^2$, $S=\\sum e_t^2/r_t$.'),
              bi('剖面 $\\hat\\sigma_w^2=S/n$；准则 $J(\\eta)=\\log(S/n)+(1/n)\\sum\\log r_t$；最小化 $J$ 得 $\\hat\\eta$。', 'Profile $\\hat\\sigma_w^2=S/n$; criterion $J(\\eta)=\\log(S/n)+(1/n)\\sum\\log r_t$; minimize $J$ to get $\\hat\\eta$.')
            ],
            details: [
              bi('精确 ML 利用所有条件密度，包括 $x_1$ 的边际分布（平稳初始方差）。', 'Exact ML uses all conditional densities, including the marginal distribution of $x_1$ (stationary initial variance).'),
              bi('计算需要对每个候选 $\\eta$ 重新做预测得到 $x_t^{t-1}$ 与 $r_t$；一般 ARMA 需数值优化。', 'Each candidate $\\eta$ requires recomputing predictions $x_t^{t-1}$ and $r_t$; general ARMA needs numerical optimization.')
            ],
            formulas: [
              f('条件分布', 'Conditional distribution', String.raw`x_t\mid x_{1:t-1}\sim N\big(x_t^{t-1}(\eta),\ \sigma_w^2r_t(\beta)\big),\qquad e_t(\eta)=x_t-x_t^{t-1}(\eta)`),
              f('负对数似然', 'Negative log-likelihood', String.raw`-2\ell=C+n\log\sigma_w^2+\sum_{t=1}^{n}\log r_t+\frac{S(\eta)}{\sigma_w^2},\qquad S(\eta)=\sum_{t=1}^{n}\frac{e_t(\eta)^2}{r_t(\beta)}`),
              f('剖面准则', 'Profile criterion', String.raw`\hat\sigma_w^2=\frac{S}{n},\qquad J(\eta)=\log\frac{S(\eta)}{n}+\frac1n\sum_{t=1}^{n}\log r_t(\beta)`)
            ],
            related: ['kp6-1', 'kp6-5', 'kp5-4']
          },
          {
            id: 'kp6-5',
            title: bi('ULS 与 CLS（及 AR(p) 的 OLS）', 'ULS, CLS and OLS for AR(p)'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('区分', 'Comparison')],
            source: 'Slide 6 · PPT pp.26–31',
            summary: bi('ULS 最小化 $S$ 但省略 $\\log r_t$；CLS 条件于初始观测最小化初始化残差平方和；AR($p$) 的 CLS 就是 OLS。', 'ULS minimizes $S$ but omits $\\log r_t$; CLS conditions on initial observations and minimizes initialized squared residuals; CLS for AR($p$) is OLS.'),
            corePoints: [
              bi('ULS：$\\min S(\\eta)=\\sum e_t^2/r_t$（保留初始加权项，省略 $\\sum\\log r_t$）。', 'ULS: $\\min S(\\eta)=\\sum e_t^2/r_t$ (retains initial weighted term, omits $\\sum\\log r_t$).'),
              bi('CLS：条件于 $x_1,\\dots,x_p$，令初始 $w_t=0$，递推 $w_t$ 后 $\\min\\sum_{t=p+1}^n w_t^2$。', 'CLS: condition on $x_1,\\dots,x_p$, set initial $w_t=0$, recurse $w_t$, then $\\min\\sum_{t=p+1}^n w_t^2$.'),
              bi('AR($p$) CLS 重参数化 $c=\\mu(1-\\sum\\phi)$ 后是 OLS；$\\hat\\sigma_{CLS}^2=S_c/[n-p-(p+1)]$。', 'AR($p$) CLS becomes OLS after reparameterizing $c=\\mu(1-\\sum\\phi)$; $\\hat\\sigma_{CLS}^2=S_c/[n-p-(p+1)]$.')
            ],
            details: [
              bi('精确 ML、ULS、CLS 在 AR(1) 的初始观测处理：exact ML 保留 $(1-\\phi^2)(x_1-\\mu)^2$ 与 $(1-\\phi^2)^{1/2}$ 归一化；ULS 保留加权平方项省略归一化；CLS 条件于 $x_1$ 完全省略初始分布。', 'AR(1) initial observation: exact ML keeps $(1-\\phi^2)(x_1-\\mu)^2$ and the $(1-\\phi^2)^{1/2}$ normalization; ULS keeps the weighted squared term but omits normalization; CLS conditions on $x_1$ and omits the initial distribution entirely.'),
              bi('无约束 OLS 不保证因果性；若系数违反因果约束需约束优化。', 'Unconstrained OLS does not enforce causality; if coefficients violate causal constraints, constrained optimization is needed.')
            ],
            formulas: [
              f('ULS', 'ULS', String.raw`\hat\eta_{ULS}=\arg\min S(\eta),\qquad S(\eta)=\sum_{t=1}^{n}\frac{e_t(\eta)^2}{r_t(\beta)}`),
              f('CLS', 'CLS', String.raw`\hat\eta_{CLS}=\arg\min\sum_{t=p+1}^{n}w_t(\eta)^2`),
              f('AR(p) OLS', 'AR(p) OLS', String.raw`S_c=\sum_{t=p+1}^{n}\Big(x_t-c-\sum_{k=1}^{p}\phi_kx_{t-k}\Big)^2,\qquad \hat\sigma_{w,CLS}^2=\frac{S_c}{n-p-(p+1)}`)
            ],
            related: ['kp6-4', 'kp6-6', 'kp3-1']
          },
          {
            id: 'kp6-6',
            title: bi('渐近分布、置信区间与过拟合', 'Asymptotics, Confidence Intervals and Overfitting'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('CI', 'CI')],
            source: 'Slide 6 · PPT pp.32–33',
            summary: bi('正则条件下 $\\sqrt n(\\hat\\beta-\\beta)\\to N(0,\\sigma_w^2\\Gamma^{-1})$；用信息矩阵给 CI；多余参数会抬高方差。', 'Under regularity conditions $\\sqrt n(\\hat\\beta-\\beta)\\to N(0,\\sigma_w^2\\Gamma^{-1})$; give CIs via information matrices; extra parameters inflate variance.'),
            corePoints: [
              bi('$\\Gamma_{p,q}$ 由辅助过程 $u_t$、$v_t$ 的自协方差构成；不是观测序列本身。', '$\\Gamma_{p,q}$ is built from autocovariances of auxiliary processes $u_t,v_t$, not the observed series itself.'),
              bi('AR(1) $\\operatorname{Var}(\\hat\\phi)\\approx(1-\\phi^2)/n$；MA(1) $\\operatorname{Var}(\\hat\\theta)\\approx(1-\\theta^2)/n$；AR(2) 对角线 $(1-\\phi_2^2)/n$。', 'AR(1) $\\operatorname{Var}(\\hat\\phi)\\approx(1-\\phi^2)/n$; MA(1) $\\operatorname{Var}(\\hat\\theta)\\approx(1-\\theta^2)/n$; AR(2) diagonal $(1-\\phi_2^2)/n$.'),
              bi('ARMA(1,1) 当 $\\phi\\approx-\\theta$ 时高不确定性；真实 AR(1) 拟合多余 AR(2) 使 $\\hat\\phi_1$ 方差由 $(1-\\phi^2)/n$ 增为 $1/n$。', 'ARMA(1,1) has high uncertainty when $\\phi\\approx-\\theta$; fitting an unnecessary AR(2) to true AR(1) inflates $\\operatorname{Var}(\\hat\\phi_1)$ from $(1-\\phi^2)/n$ to $1/n$.')
            ],
            details: [
              bi('近似 95% 边际 CI：$\\hat\\beta_j\\pm1.96\\sqrt{(\\sigma_w^2/n)(\\Gamma^{-1})_{jj}}$。', 'Approximate 95% marginal CI: $\\hat\\beta_j\\pm1.96\\sqrt{(\\sigma_w^2/n)(\\Gamma^{-1})_{jj}}$.'),
              bi('参数接近边界（如 MA 近不可逆）时正态近似可能不准，区间需谨慎。', 'Normal approximations may be poor near boundaries (e.g. MA near noninvertible); interpret intervals cautiously.')
            ],
            formulas: [
              f('渐近正态', 'Asymptotic normality', String.raw`\sqrt n(\hat\beta-\beta)\to N(0,\sigma_w^2\Gamma_{p,q}^{-1}),\qquad \hat\beta_j\pm1.96\sqrt{\frac{\sigma_w^2}{n}(\Gamma^{-1})_{jj}}`),
              f('特例', 'Special cases', String.raw`\begin{aligned}
\text{AR(1): }&\operatorname{Var}(\hat\phi)\approx\frac{1-\phi^2}{n}\\
\text{MA(1): }&\operatorname{Var}(\hat\theta)\approx\frac{1-\theta^2}{n}\\
\text{AR(2): }&\text{diagonal }\frac{1-\phi_2^2}{n}
\end{aligned}`)
            ],
            related: ['kp6-2', 'kp6-4', 'kp6-5']
          }
        ]
      },
      {
        id: 'ch7',
        number: '07',
        title: bi('ARIMA 与季节模型', 'ARIMA and Seasonal Models'),
        short: bi('差分、预测与 SARIMA', 'Differencing, Forecasting & SARIMA'),
        description: bi('差分与积分、ARIMA 预测/MSPE、ADF/KPSS、诊断选择、SARIMA 与自相关误差回归。', 'Differencing and integration, ARIMA forecasting/MSPE, ADF/KPSS, diagnostics, SARIMA and regression with ARMA errors.'),
        knowledge: [
          {
            id: 'kp7-1',
            title: bi('非平稳处理：去趋势 vs 差分', 'Nonstationarity: Detrending vs Differencing'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('概念', 'Concept')],
            source: 'Slide 7 · PPT pp.1–8',
            summary: bi('$x_t=\\mu_t+y_t$；差分可消除线性/多项式确定性趋势与随机趋势，但过度差分有害。', '$x_t=\\mu_t+y_t$; differencing removes linear/polynomial deterministic trends and stochastic trends, but over-differencing is harmful.'),
            corePoints: [
              bi('线性趋势 $\\nabla\\mu_t=\\beta_1$；$k$ 次多项式 $\\nabla^k\\mu_t=k!\\beta_k$；随机趋势 $\\mu_t=\\mu_{t-1}+v_t$ ⇒ $\\nabla\\mu_t=v_t$。', 'Linear trend $\\nabla\\mu_t=\\beta_1$; degree-$k$ polynomial $\\nabla^k\\mu_t=k!\\beta_k$; stochastic trend $\\mu_t=\\mu_{t-1}+v_t$ ⇒ $\\nabla\\mu_t=v_t$.'),
              bi('增量仍含趋势（如双重随机趋势）需 $\\nabla^2x_t$ 才平稳。', 'If increments still contain a trend (e.g. double stochastic trend), $\\nabla^2x_t$ is needed.'),
              bi('过度差分：白噪声差分后 $\\rho(1)=-1/2$；平稳 AR 差分后 MA 因子有单位根 → 不必要依赖与不可逆。', 'Over-differencing: differenced white noise has $\\rho(1)=-1/2$; differencing stationary AR adds a unit-root MA factor → unnecessary dependence and noninvertibility.')
            ],
            details: [
              bi('策略：先得到平稳序列，套用 ARMA 估计与预测，再积分重建原序列预测。', 'Strategy: obtain a stationary series, apply ARMA estimation and forecasting, then integrate back to forecasts of the original series.'),
              bi('差分确定性趋势也会改变平稳部分的依赖结构，可能比正确设定去趋势更复杂。', 'Differencing a deterministic trend also changes the dependence of the stationary part and may be more complex than proper detrending.')
            ],
            formulas: [
              f('差分消除趋势', 'Differencing removes trend', String.raw`\nabla(\beta_0+\beta_1t)=\beta_1,\qquad \nabla^k(\beta_0+\beta_1t+\cdots+\beta_kt^k)=k!\beta_k`),
              f('随机趋势', 'Stochastic trend', String.raw`\mu_t=\mu_{t-1}+v_t\ \Rightarrow\ \nabla\mu_t=v_t`)
            ],
            related: ['kp2-5', 'kp3-3', 'kp7-2']
          },
          {
            id: 'kp7-2',
            title: bi('ARIMA(p,d,q) 定义与积分', 'ARIMA(p,d,q) Definition and Integration'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('定义', 'Definition')],
            source: 'Slide 7 · PPT pp.9–14',
            summary: bi('差分 $d$ 次后为 ARMA($p,q$)：$\\phi(B)(1-B)^dx_t=\\theta(B)w_t$；预测后要积分回水平。', 'After $d$ differences the series is ARMA($p,q$): $\\phi(B)(1-B)^dx_t=\\theta(B)w_t$; integrate forecasts back to levels.'),
            corePoints: [
              bi('$d=0$ 退化为 ARMA($p,q$)；$p,q$ 是差分序列 $y_t=\\nabla^dx_t$ 的 AR/MA 阶。', '$d=0$ reduces to ARMA($p,q$); $p,q$ are the AR/MA orders of the differenced series $y_t=\\nabla^dx_t$.'),
              bi('一次差分：$x_t=x_0+\\sum_{j=1}^ty_j$；重建需初始水平。两次差分还需初始变化。', 'First difference: $x_t=x_0+\\sum_{j=1}^ty_j$; reconstruction needs an initial level. Second difference also needs an initial change.'),
              bi('ARIMA(1,1,0) 展开成水平方程有两个滞后；ARIMA(0,1,1) 是平坦预测/EWMA 的原型。', 'ARIMA(1,1,0) expands to a level equation with two lags; ARIMA(0,1,1) is the prototype of flat forecasts/EWMA.')
            ],
            details: [
              bi('例子：随机游走带漂移 ARIMA(0,1,0)：$\\nabla x_t=\\delta+w_t$。', 'Example: random walk with drift is ARIMA(0,1,0): $\\nabla x_t=\\delta+w_t$.'),
              bi('ARIMA(1,1,0)：$y_t=0.5y_{t-1}+w_t$ ⇔ $x_t=1.5x_{t-1}-0.5x_{t-2}+w_t$。', 'ARIMA(1,1,0): $y_t=0.5y_{t-1}+w_t$ ⇔ $x_t=1.5x_{t-1}-0.5x_{t-2}+w_t$.'),
              bi('冲击对变化衰减，对水平累积；ARIMA(0,1,1) 的变化在 2 期后消失但水平永久保留冲击。', 'Shock effects decay in changes but accumulate in levels; in ARIMA(0,1,1), change effects vanish after two periods but permanently remain in the level.')
            ],
            formulas: [
              f('ARIMA(p,d,q)', 'ARIMA(p,d,q)', String.raw`\phi(B)(1-B)^d x_t=\theta(B)w_t,\qquad y_t=\nabla^d x_t=(1-B)^d x_t\sim \text{ARMA}(p,q)`),
              f('积分重建', 'Integration', String.raw`d=1:\qquad x_t=x_0+\sum_{j=1}^{t}y_j`)
            ],
            related: ['kp7-1', 'kp7-3', 'kp7-6']
          },
          {
            id: 'kp7-3',
            title: bi('常数项与均值', 'Constant Term and Mean'),
            core: false,
            tags: [bi('易错', 'Trap'), bi('计算', 'Computation')],
            source: 'Slide 7 · PPT pp.15–16',
            summary: bi('差分序列的均值 $\\mu$ 与常数项 $\\delta$ 不同：$\\delta=\\mu(1-\\sum\\phi)=\\mu\\cdot\\phi(1)$。', 'The mean $\\mu$ of the differenced series differs from the constant $\\delta$: $\\delta=\\mu(1-\\sum\\phi)=\\mu\\cdot\\phi(1)$.'),
            corePoints: [
              bi('两种等价写法：$\\phi(B)(y_t-\\mu)=\\theta(B)w_t$ ⇔ $\\phi(B)y_t=\\delta+\\theta(B)w_t$。', 'Two equivalent forms: $\\phi(B)(y_t-\\mu)=\\theta(B)w_t$ ⇔ $\\phi(B)y_t=\\delta+\\theta(B)w_t$.'),
              bi('一次差分时 $\\mu$ 是 $x_t$ 每步平均变化；例 $y_t=1+0.5y_{t-1}+w_t$ ⇒ $\\mu=1/(1-0.5)=2$，而常数项 $\\delta=1$。', 'With one difference, $\\mu$ is the average change of $x_t$; e.g. $y_t=1+0.5y_{t-1}+w_t$ ⇒ $\\mu=1/(1-0.5)=2$ while $\\delta=1$.'),
              bi('软件输出的 intercept 可能不是均值；要看清楚输出含义。', 'Software “intercept” may not equal the mean; check what the output represents.')
            ],
            details: [
              bi('AR(1) 的均值 $\\mu=c/(1-\\phi)$；若只看 $c$ 会误判长期变化。', 'For AR(1), $\\mu=c/(1-\\phi)$; looking only at $c$ misstates long-run change.')
            ],
            formulas: [
              f('均值与常数项', 'Mean and constant', String.raw`\delta=\mu(1-\phi_1-\cdots-\phi_p)=\mu\cdot\phi(1),\qquad \mu=\frac{\delta}{\phi(1)}`)
            ],
            related: ['kp7-2', 'kp5-1']
          },
          {
            id: 'kp7-4',
            title: bi('单位根检验：ADF 与 KPSS', 'Unit-root Tests: ADF and KPSS'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('检验', 'Testing')],
            source: 'Slide 7 · PPT pp.17–22',
            summary: bi('ADF 原假设存在单位根；KPSS 原假设平稳；两者 $p<0.05$ 的“是否需要差分”方向相反。', 'ADF $H_0$: unit root exists; KPSS $H_0$: stationarity; their $p<0.05$ conclusions about differencing are opposite.'),
            corePoints: [
              bi('ADF：$H_0$ 单位根；$p<0.05$ 拒绝 ⇒ 无需差分；第一类错误控制“错误拒绝真单位根”（欠差分）。', 'ADF: $H_0$ unit root; reject at $p<0.05$ ⇒ no differencing needed; Type I error is wrongly rejecting a true unit root (under-differencing).'),
              bi('KPSS：$H_0$ 无随机趋势/平稳；$p<0.05$ 拒绝 ⇒ 需要差分；第一类错误控制“错误拒绝真平稳”（过差分）。', 'KPSS: $H_0$ no stochastic trend/stationary; reject at $p<0.05$ ⇒ differencing needed; Type I error is wrongly rejecting true stationarity (over-differencing).'),
              bi('DF 回归 $\\nabla x_t=\\gamma x_{t-1}+w_t$，$H_0:\\gamma=0$ vs $H_1:\\gamma<0$；$t_\\gamma$ 用 Dickey–Fuller 非标准临界值，普通 $t$ 临界值失效。', 'DF regression $\\nabla x_t=\\gamma x_{t-1}+w_t$, $H_0:\\gamma=0$ vs $H_1:\\gamma<0$; use Dickey–Fuller nonstandard critical values, not ordinary $t$ values.')
            ],
            details: [
              bi('ADF 增广：$\\nabla x_t=\\gamma x_{t-1}+\\sum\\beta_j\\nabla x_{t-j}+w_t$，$\\gamma=\\sum\\phi_i-1$，检验 $\\sum\\phi_i=1$。', 'Auxiliary ADF regression: $\\nabla x_t=\\gamma x_{t-1}+\\sum_{j=1}^{p-1}\\beta_j\\nabla x_{t-j}+w_t$, $\\gamma=\\sum\\phi_i-1$; test $\\sum\\phi_i=1$.'),
              bi('KPSS 模型允许线性趋势，原假设为趋势/水平平稳；拒绝提示存在随机非平稳。', 'The KPSS model allows a linear trend and tests trend/level stationarity; rejection suggests stochastic nonstationarity.'),
              bi('不拒绝原假设只是证据不足，不是证明原假设成立。', 'Non-rejection is only lack of evidence, not proof of the null.')
            ],
            formulas: [
              f('ADF 回归', 'ADF regression', String.raw`\nabla x_t=\gamma x_{t-1}+w_t,\qquad H_0:\gamma=0,\quad H_1:\gamma<0`),
              f('判定方向', 'Decision directions', String.raw`\text{ADF }p<0.05\Rightarrow\text{no differencing}\qquad \text{KPSS }p<0.05\Rightarrow\text{difference}`)
            ],
            related: ['kp7-1', 'kp7-2', 'kp7-5']
          },
          {
            id: 'kp7-5',
            title: bi('ARIMA 建模流程、诊断与模型选择', 'ARIMA Workflow, Diagnostics and Model Selection'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('流程', 'Workflow')],
            source: 'Slide 7 · PPT pp.23–31',
            summary: bi('画图→变换→定 $d$ 与 $p,q$→估计→残差诊断→模型选择；诊断不佳要迭代。', 'Plot → transform → choose $d$ and $p,q$ → estimate → residual diagnostics → model selection; iterate if diagnostics fail.'),
            corePoints: [
              bi('残差：$w_t=y_t-y_t^{t-1}$，标准化 $e_t=w_t/\\sqrt{P_t^{t-1}}$；应零均值、单位方差、无序列相关。', 'Residuals: $w_t=y_t-y_t^{t-1}$, standardized $e_t=w_t/\\sqrt{P_t^{t-1}}$; should have zero mean, unit variance, and no serial correlation.'),
              bi('诊断：残差时间图、残差 ACF、Normal Q–Q；Ljung–Box 自由度 $H-p-q$，$H$ 常取 20。', 'Diagnostics: residual time plot, residual ACF, Normal Q–Q; Ljung–Box df $H-p-q$, often $H=20$.'),
              bi('AIC/AICc/BIC 权衡拟合与复杂度；必须在同一序列、同一观测上比较；先定变换与 $d$ 再比 ARMA 阶数。', 'AIC/AICc/BIC trade fit against complexity; compare on the same series and observations; choose transformation and $d$ before comparing ARMA orders.')
            ],
            details: [
              bi('GNP 例 3.39：log 差分后候选 ARIMA(0,1,2) 与 ARIMA(1,1,0) 拟合相近；AIC/AICc 略偏 MA(2)，BIC 偏简约 AR(1)。', 'GNP Example 3.39: after log-differencing, ARIMA(0,1,2) and ARIMA(1,1,0) fit similarly; AIC/AICc slightly favor MA(2), BIC favors the simpler AR(1).'),
              bi('varve 例 3.41：ARIMA(0,1,1) 残差仍有自相关，改用 ARIMA(1,1,1) 后改善。', 'Varve Example 3.41: ARIMA(0,1,1) residuals still show autocorrelation; ARIMA(1,1,1) improves.'),
              bi('样本内拟合好不一定样本外预测好；多余项可能过拟合。', 'Good in-sample fit does not guarantee good out-of-sample forecasts; extra terms may overfit.')
            ],
            formulas: [
              f('标准化残差', 'Standardized residuals', String.raw`w_t=y_t-y_t^{t-1},\qquad e_t=\frac{w_t}{\sqrt{P_t^{t-1}}}`),
              f('Ljung–Box', 'Ljung–Box', String.raw`Q=n(n+2)\sum_{h=1}^{H}\frac{\rho_e(h)^2}{n-h}\approx\chi^2_{H-p-q}`),
              f('信息准则', 'Information criteria', String.raw`\text{AIC}=-2\ell+2k,\qquad \text{BIC}=-2\ell+k\log n\quad(\text{smaller is better})`)
            ],
            related: ['kp2-4', 'kp3-2', 'kp7-4', 'kp7-6']
          },
          {
            id: 'kp7-6',
            title: bi('ARIMA 预测、MSPE 与对数还原', 'ARIMA Forecasting, MSPE and Log Back-transformation'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('计算', 'Computation')],
            source: 'Slide 7 · PPT pp.32–44',
            summary: bi('先预测差分 $y_t$ 的 ARMA，再积分回水平；用累积 $\\psi^{(d)}$ 权重计算 MSPE。', 'Forecast the ARMA differences $y_t$, integrate back to levels, and use accumulated $\\psi^{(d)}$ weights for MSPE.'),
            corePoints: [
              bi('积分：$x_{n+m}^n=x_n+\\sum_{j=1}^my_{n+j}^n$（$d=1$），保持同一起点 $n$。', 'Integration: $x_{n+m}^n=x_n+\\sum_{j=1}^my_{n+j}^n$ ($d=1$), keeping the same origin $n$.'),
              bi('$\\psi^{(d)}(z)=\\theta(z)/[(1-z)^d\\phi(z)]=\\sum\\psi_j^{(d)}z^j$；$P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(d)})^2$。', '$\\psi^{(d)}(z)=\\theta(z)/[(1-z)^d\\phi(z)]=\\sum\\psi_j^{(d)}z^j$; $P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(d)})^2$.'),
              bi('$d=1$ 时 $\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$；随机游走 $P=m\\sigma_w^2$。', 'For $d=1$, $\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$; random walk $P=m\\sigma_w^2$.')
            ],
            details: [
              bi('随机游走带漂移：$x_{n+m}^n=x_n+m\\delta$，零漂移为平线，非零漂移为直线。', 'Random walk with drift: $x_{n+m}^n=x_n+m\\delta$; zero drift gives a flat forecast, nonzero drift gives a straight line.'),
              bi('ARIMA(1,1,0) $y_t=1+0.5y_{t-1}+w_t$，$x_n=100,y_n=4$ ⇒ 未来 3 步 $103,105.5,107.75$；长期 $y\\to2$、水平斜率 2。', 'ARIMA(1,1,0) $y_t=1+0.5y_{t-1}+w_t$, $x_n=100,y_n=4$ ⇒ next three $103,105.5,107.75$; long-run $y\\to2$, level slope 2.'),
              bi('ARIMA(0,1,1) $x_t=x_{t-1}+w_t-\\lambda w_{t-1}$：$x_{n+m}^n=x_n-\\lambda w_n$（平坦），但 $P=\\sigma_w^2[1+(m-1)(1-\\lambda)^2]$；EWMA 递推 $x_{n+1}^n=(1-\\lambda)x_n+\\lambda x_n^{n-1}$。', 'ARIMA(0,1,1) $x_t=x_{t-1}+w_t-\\lambda w_{t-1}$: $x_{n+m}^n=x_n-\\lambda w_n$ (flat), but $P=\\sigma_w^2[1+(m-1)(1-\\lambda)^2]$; EWMA recursion $x_{n+1}^n=(1-\\lambda)x_n+\\lambda x_n^{n-1}$.'),
              bi('$d=2$：$x_{n+m}^n=x_n+mv_n+\\sum_{j=1}^m(m-j+1)y_{n+j}^n$。', '$d=2$: $x_{n+m}^n=x_n+mv_n+\\sum_{j=1}^m(m-j+1)y_{n+j}^n$.'),
              bi('对数还原：$z=\\log x$ 高斯预测下，中位数 $\\exp(z^n)$，均值 $\\exp(z^n+P/2)$，PI 对对数端点取指数。', 'Log back-transformation: if $z=\\log x$ has Gaussian forecasts, median $\\exp(z^n)$, mean $\\exp(z^n+P/2)$, and transform PI endpoints by exponentiating.')
            ],
            formulas: [
              f('积分预测', 'Integrated forecast', String.raw`x_{n+m}^n=x_n+\sum_{j=1}^{m}y_{n+j}^n`),
              f('MSPE', 'MSPE', String.raw`\begin{aligned}
\psi^{(d)}(z)&=\frac{\theta(z)}{(1-z)^d\phi(z)}=\sum_{j\ge0}\psi_j^{(d)}z^j\\
P_{n+m}^n&=\sigma_w^2\sum_{j=0}^{m-1}\big(\psi_j^{(d)}\big)^2\\
d=1:\quad &\psi_j^{(1)}=\sum_{k=0}^{j}\psi_k
\end{aligned}`),
              f('随机游走带漂移', 'Random walk with drift', String.raw`x_{n+m}^n=x_n+m\delta,\qquad P_{n+m}^n=m\sigma_w^2`)
            ],
            related: ['kp7-2', 'kp5-4', 'kp7-5']
          },
          {
            id: 'kp7-7',
            title: bi('季节 ARIMA（SARIMA）', 'Seasonal ARIMA (SARIMA)'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('季节', 'Seasonal')],
            source: 'Slide 7 · PPT pp.45–61',
            summary: bi('季节滞后 $B^s$；纯季节 ARMA($P,Q$)$_s$ 与乘法 SARMA/SARIMA；季节差分 $\\nabla_s=(1-B^s)$。', 'Seasonal lag $B^s$; pure seasonal ARMA($P,Q$)$_s$ and multiplicative SARMA/SARIMA; seasonal difference $\\nabla_s=(1-B^s)$.'),
            corePoints: [
              bi('纯季节 AR(1)：$y_t=\\Phi y_{t-s}+w_t$，$\\rho(ks)=\\Phi^k$，其他正滞后为 0；季节 MA(1)：$\\rho(s)=\\Theta/(1+\\Theta^2)$，其余为 0。', 'Pure seasonal AR(1): $y_t=\\Phi y_{t-s}+w_t$, $\\rho(ks)=\\Phi^k$, other positive lags zero; seasonal MA(1): $\\rho(s)=\\Theta/(1+\\Theta^2)$, others zero.'),
              bi('乘法 SARIMA：$\\phi(B)\\Phi_P(B^s)(1-B)^d(1-B^s)^Dx_t=\\delta+\\theta(B)\\Theta_Q(B^s)w_t$，记 ARIMA($p,d,q$)$\\times(P,D,Q)_s$。', 'Multiplicative SARIMA: $\\phi(B)\\Phi_P(B^s)(1-B)^d(1-B^s)^Dx_t=\\delta+\\theta(B)\\Theta_Q(B^s)w_t$, denoted ARIMA($p,d,q$)$\\times(P,D,Q)_s$.'),
              bi('展开 MA：$(1+\\theta B)(1+\\Theta B^s)=1+\\theta B+\\Theta B^s+\\theta\\Theta B^{s+1}$，交互滞后 $s+1$ 不能漏。', 'Expand MA: $(1+\\theta B)(1+\\Theta B^s)=1+\\theta B+\\Theta B^s+\\theta\\Theta B^{s+1}$; do not drop the interaction lag $s+1$.'),
              bi('例 3.47：$y_t=\\Phi y_{t-12}+w_t+\\theta w_{t-1}$ ⇒ $\\rho(12k)=\\Phi^k$，$\\rho(12k\\pm1)=\\theta\\Phi^k/(1+\\theta^2)$。', 'Example 3.47: $y_t=\\Phi y_{t-12}+w_t+\\theta w_{t-1}$ ⇒ $\\rho(12k)=\\Phi^k$, $\\rho(12k\\pm1)=\\theta\\Phi^k/(1+\\theta^2)$.')
            ],
            details: [
              bi('Airline 例 3.49：log → ∇ → ∇₁₂∇log 平稳；季节 lag 12 ACF 截尾、PACF 拖尾 ⇒ $P=0,Q=1$；短滞后均拖尾 ⇒ $p=q=1$；最终 ARIMA(0,1,1)×(0,1,1)₁₂。', 'Airline Example 3.49: log → ∇ → ∇₁₂∇log stationary; seasonal lag 12 ACF cuts off, PACF tails ⇒ $P=0,Q=1$; short lags both tail ⇒ $p=q=1$; final ARIMA(0,1,1)×(0,1,1)₁₂.'),
              bi('季节哑变量模型固定季节均值；季节 ARIMA 建模跨季节依赖；二者可同时使用。', 'Seasonal dummies model fixed seasonal means; seasonal ARIMA models dependence across seasons; they can be used together.'),
              bi('季节差分通常 $D=1$ 足够；不要过度季节差分。', 'Usually $D=1$ is enough for seasonal differencing; avoid over-differencing.')
            ],
            formulas: [
              f('SARIMA', 'SARIMA', String.raw`\phi(B)\Phi_P(B^s)(1-B)^d(1-B^s)^D x_t=\delta+\theta(B)\Theta_Q(B^s)w_t`),
              f('季节 AR/MA ACF', 'Seasonal AR/MA ACF', String.raw`\begin{aligned}
\text{Seasonal AR(1): }&\rho(ks)=\Phi^k,\ \text{other positive lags }0\\
\text{Seasonal MA(1): }&\rho(s)=\frac{\Theta}{1+\Theta^2},\ \text{others }0
\end{aligned}`),
              f('乘法 MA 展开', 'Multiplicative MA expansion', String.raw`(1+\theta B)(1+\Theta B^s)w_t=w_t+\theta w_{t-1}+\Theta w_{t-s}+\theta\Theta w_{t-s-1}`)
            ],
            related: ['kp1-3', 'kp7-2', 'kp7-5']
          },
          {
            id: 'kp7-8',
            title: bi('自相关误差回归', 'Regression with Autocorrelated Errors'),
            core: false,
            tags: [bi('回归', 'Regression'), bi('模型', 'Modeling')],
            source: 'Slide 7 · PPT pp.62–65',
            summary: bi('回归误差可含 AR/ARMA 结构；作用算子变换后联合估计回归与误差参数。', 'Regression errors may have AR/ARMA structure; apply operator transformations and estimate regression and error parameters jointly.'),
            corePoints: [
              bi('AR($p$) 误差 $\\phi(B)x_t=w_t$：对回归方程作用 $\\phi(B)$，$y_t^*=\\sum\\beta_jz_{tj}^*+w_t$。', 'AR($p$) errors $\\phi(B)x_t=w_t$: apply $\\phi(B)$ to the regression, $y_t^*=\\sum\\beta_jz_{tj}^*+w_t$.'),
              bi('ARMA 误差：$\\pi(B)=\\theta(B)^{-1}\\phi(B)$，$\\pi(B)y_t=\\sum\\beta_j\\pi(B)z_{tj}+w_t$。', 'ARMA errors: $\\pi(B)=\\theta(B)^{-1}\\phi(B)$, $\\pi(B)y_t=\\sum\\beta_j\\pi(B)z_{tj}+w_t$.'),
              bi('实用顺序：OLS 回归留残差 → 看残差 ACF/PACF 提误差模型 → 联合拟合 → 诊断新息。', 'Practical sequence: OLS regression and residuals → inspect residual ACF/PACF to propose an error model → joint fit → diagnose innovations.')
            ],
            details: [
              bi('对每个候选 $(\\beta,\\phi,\\theta)$ 计算初始化残差 $w_t$，最小化 $\\sum w_t^2$（数值估计）。', 'For each candidate $(\\beta,\\phi,\\theta)$, compute initialized residuals $w_t$ and minimize $\\sum w_t^2$ numerically.'),
              bi('若只做 OLS 而忽略自相关误差，系数估计可能仍无偏但标准误/检验失效；时间序列回归需注意。', 'Ignoring autocorrelated errors in OLS may leave estimates unbiased but invalidates standard errors/tests.')
            ],
            formulas: [
              f('AR 误差变换', 'AR-error transformation', String.raw`y_t=\sum\beta_jz_{tj}+x_t,\quad \phi(B)x_t=w_t\ \Rightarrow\ \phi(B)y_t=\sum\beta_j\phi(B)z_{tj}+w_t`),
              f('ARMA 误差变换', 'ARMA-error transformation', String.raw`\pi(B)=\theta(B)^{-1}\phi(B),\qquad \pi(B)y_t=\sum\beta_j\pi(B)z_{tj}+w_t`)
            ],
            related: ['kp3-1', 'kp3-2', 'kp7-5']
          }
        ]
      },
      {
        id: 'ch8',
        number: '08',
        title: bi('ARCH 与 GARCH', 'ARCH and GARCH'),
        short: bi('波动率模型', 'Volatility Models'),
        description: bi('波动聚集、ARCH/GARCH 定义与性质、ARMA–GARCH、条件 MLE 与预测。', 'Volatility clustering, ARCH/GARCH definitions and properties, ARMA–GARCH, conditional MLE and forecasting.'),
        knowledge: [
          {
            id: 'kp8-1',
            title: bi('收益与波动聚集', 'Returns and Volatility Clustering'),
            core: false,
            tags: [bi('概念', 'Concept'), bi('动机', 'Motivation')],
            source: 'Slide 8 · PPT pp.1–3',
            summary: bi('金融收益序列相关低但绝对值高度相关、波动率随时间变化、极端值成簇。', 'Financial returns have low serial correlation but highly correlated absolute values, time-varying volatility, and clustered extremes.'),
            corePoints: [
              bi('收益 $r_t=\\log x_t-\\log x_{t-1}\\approx(x_t-x_{t-1})/x_t$。', 'Return $r_t=\\log x_t-\\log x_{t-1}\\approx(x_t-x_{t-1})/x_t$.'),
              bi('经验事实：收益非 iid 但序列相关低；绝对值高度相关；波动率时变；极端值成簇。', 'Empirical facts: returns are not iid but have low serial correlation; absolute values are highly correlated; volatility varies over time; extremes cluster.'),
              bi('ARMA 描述条件均值依赖；波动率模型描述下一收益围绕期望的波动幅度。', 'ARMA describes conditional mean dependence; volatility models describe how widely the next return varies around its mean.')
            ],
            details: [
              bi('DJIA 2008 危机例子：大涨大跌成簇出现；简单 ARMA 只能解释期望收益，解释不了波动变化。', 'DJIA 2008 crisis example: large gains and losses cluster; a simple ARMA explains mean returns but not changing volatility.'),
              bi('条件方差/波动率模型的核心是描述 $\\sigma_t^2$ 的时变结构。', 'The core of conditional-variance models is describing the time-varying structure of $\\sigma_t^2$.')
            ],
            formulas: [
              f('收益', 'Return', String.raw`r_t=\log x_t-\log x_{t-1}\approx\frac{x_t-x_{t-1}}{x_t}`)
            ],
            related: ['kp8-2', 'kp2-2']
          },
          {
            id: 'kp8-2',
            title: bi('ARCH(1) 模型与条件方差', 'ARCH(1) and Conditional Variance'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('定义', 'Definition')],
            source: 'Slide 8 · PPT pp.3–4',
            summary: bi('$r_t=\\sigma_t\\varepsilon_t$，$\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2$；条件方差依赖昨日平方收益，即使条件均值恒为 0 也能产生波动聚集。', '$r_t=\\sigma_t\\varepsilon_t$, $\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2$; conditional variance depends on yesterday squared return, producing volatility clustering even with zero conditional mean.'),
            corePoints: [
              bi('$\\varepsilon_t\\stackrel{iid}{\\sim}(0,1)$，$\\alpha_0\\ge0$（基准方差），$\\alpha_1\\ge0$（昨日收益对今日方差贡献）。', '$\\varepsilon_t\\stackrel{iid}{\\sim}(0,1)$, $\\alpha_0\\ge0$ (baseline variance), $\\alpha_1\\ge0$ (contribution of yesterday squared return).'),
              bi('$\\operatorname{Var}(r_t\\mid r_{t-1},r_{t-2},\\dots)=\\sigma_t^2$；$\\sigma_t$ 是波动率；$E(r_t\\mid\\text{past})=0$。', '$\\operatorname{Var}(r_t\\mid r_{t-1},r_{t-2},\\dots)=\\sigma_t^2$; $\\sigma_t$ is volatility; $E(r_t\\mid\\text{past})=0$.'),
              bi('$E(r_t)=0$；$\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1)$（$\\alpha_1<1$）；$\\operatorname{Cov}(r_t,r_{t-k})=0\\ (k\\ge1)$。', '$E(r_t)=0$; $\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1)$ ($\\alpha_1<1$); $\\operatorname{Cov}(r_t,r_{t-k})=0\\ (k\\ge1)$.')
            ],
            details: [
              bi('ARCH(1) 是自回归条件异方差：$|r_{t-1}|$ 大 ⇒ $\\sigma_t^2$ 大；$|r_{t-1}|$ 小 ⇒ 平静市场。', 'ARCH(1) is autoregressive conditional heteroskedasticity: large $|r_{t-1}|$ ⇒ large $\\sigma_t^2$; small $|r_{t-1}|$ ⇒ calm market.'),
              bi('长期无条件方差为常数，但条件方差随历史变化，因此仍能产生波动聚集。', 'Long-run unconditional variance is constant, but conditional variance changes with history, generating volatility clustering.')
            ],
            formulas: [
              f('ARCH(1)', 'ARCH(1)', String.raw`r_t=\sigma_t\varepsilon_t,\quad \varepsilon_t\stackrel{iid}{\sim}(0,1),\qquad \sigma_t^2=\alpha_0+\alpha_1r_{t-1}^2`),
              f('无条件性质', 'Unconditional properties', String.raw`\begin{aligned}
E(r_t)&=0\\
\operatorname{Var}(r_t)&=\frac{\alpha_0}{1-\alpha_1}\quad(\alpha_1<1)\\
\operatorname{Cov}(r_t,r_{t-k})&=0\quad(k\ge1)
\end{aligned}`)
            ],
            related: ['kp8-1', 'kp8-3', 'kp8-4']
          },
          {
            id: 'kp8-3',
            title: bi('平方收益的 AR(1) 表示', 'Squared Returns as AR(1)'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('推导', 'Derivation')],
            source: 'Slide 8 · PPT pp.5–6',
            summary: bi('$r_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+v_t$，$v_t=\\sigma_t^2(\\varepsilon_t^2-1)$；因此 $r_t^2$ 是非高斯因果 AR(1)，ACF 为 $\\alpha_1^k$。', '$r_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+v_t$, $v_t=\\sigma_t^2(\\varepsilon_t^2-1)$; hence $r_t^2$ is a non-Gaussian causal AR(1) with ACF $\\alpha_1^k$.'),
            corePoints: [
              bi('$r_t^2$ 的均值 $\\alpha_0/(1-\\alpha_1)$；ACF $\\rho_{r^2}(k)=\\alpha_1^k$，显示波动聚集。', 'Mean of $r_t^2$ is $\\alpha_0/(1-\\alpha_1)$; ACF $\\rho_{r^2}(k)=\\alpha_1^k$, revealing volatility clustering.'),
              bi('$\\operatorname{Var}(r_t^2)$ 存在需 $3\\alpha_1^2<1$（即 $\\alpha_1<1/\\sqrt3$）；这比 $r_t$ 有限方差条件 $\\alpha_1<1$ 更强。', '$\\operatorname{Var}(r_t^2)$ exists only if $3\\alpha_1^2<1$ (i.e. $\\alpha_1<1/\\sqrt3$), stronger than the finite-variance condition $\\alpha_1<1$ for $r_t$.'),
              bi('$r_t$ 的 ACF 只看带符号线性关联，会漏掉幅度依赖；要看 $r_t^2$（或 $|r_t|$）的 ACF。', 'ACF of $r_t$ measures signed linear association and misses magnitude dependence; inspect ACF of $r_t^2$ (or $|r_t|$).')
            ],
            details: [
              bi('$v_t=\\sigma_t^2(\\varepsilon_t^2-1)$ 是零均值 shifted $\\chi_1^2$ 变量，非高斯白噪声。', '$v_t=\\sigma_t^2(\\varepsilon_t^2-1)$ is a zero-mean shifted $\\chi_1^2$ variable, non-Gaussian white noise.'),
              bi('ARCH($p$) 的平方表示为 AR($p$)；GARCH(1,1) 的平方表示为 ARMA(1,1)。', 'The squared representation is AR($p$) for ARCH($p$) and ARMA(1,1) for GARCH(1,1).')
            ],
            formulas: [
              f('平方表示', 'Squared representation', String.raw`r_t^2=\alpha_0+\alpha_1r_{t-1}^2+v_t,\qquad v_t=\sigma_t^2(\varepsilon_t^2-1),\quad E(v_t)=0`),
              f('ACF 与矩条件', 'ACF and moment conditions', String.raw`\begin{aligned}
E(r_t^2)&=\frac{\alpha_0}{1-\alpha_1}\\
\rho_{r^2}(k)&=\alpha_1^k\quad(k\ge1)\\
\operatorname{Var}(r_t^2)<\infty&\iff 3\alpha_1^2<1
\end{aligned}`)
            ],
            related: ['kp8-2', 'kp8-4']
          },
          {
            id: 'kp8-4',
            title: bi('ARCH(p)、GARCH(p,q) 与平稳条件', 'ARCH(p), GARCH(p,q) and Stationarity'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('模型', 'Model')],
            source: 'Slide 8 · PPT pp.7–8',
            summary: bi('ARCH($p$) 用 $p$ 个过去平方；GARCH 加入过去方差滞后；GARCH(1,1) 的无条件方差为 $\\alpha_0/(1-\\alpha_1-\\beta_1)$。', 'ARCH($p$) uses $p$ past squares; GARCH adds past variance lags; GARCH(1,1) unconditional variance is $\\alpha_0/(1-\\alpha_1-\\beta_1)$.'),
            corePoints: [
              bi('ARCH($p$)：$\\sigma_t^2=\\alpha_0+\\sum\\alpha_jr_{t-j}^2$；$r_t^2$ 为 AR($p$)；有限方差条件 $\\sum\\alpha_j<1$。', 'ARCH($p$): $\\sigma_t^2=\\alpha_0+\\sum\\alpha_jr_{t-j}^2$; $r_t^2$ is AR($p$); finite-variance condition $\\sum\\alpha_j<1$.'),
              bi('GARCH(1,1)：$\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$；$\\alpha_1+\\beta_1<1$ 时 $r_t^2=\\alpha_0+(\\alpha_1+\\beta_1)r_{t-1}^2+v_t-\\beta_1v_{t-1}$ 为因果 ARMA(1,1)。', 'GARCH(1,1): $\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$; when $\\alpha_1+\\beta_1<1$, $r_t^2=\\alpha_0+(\\alpha_1+\\beta_1)r_{t-1}^2+v_t-\\beta_1v_{t-1}$ is causal ARMA(1,1).'),
              bi('GARCH(1,1) 无条件方差 $\\alpha_0/(1-\\alpha_1-\\beta_1)$；$\\alpha_1$ 权重昨日平方冲击，$\\beta_1$ 权重昨日方差。', 'GARCH(1,1) unconditional variance $\\alpha_0/(1-\\alpha_1-\\beta_1)$; $\\alpha_1$ weights yesterday squared shock, $\\beta_1$ weights yesterday variance.')
            ],
            details: [
              bi('GARCH($p,q$)：$\\sigma_t^2=\\alpha_0+\\sum_{i=1}^p\\alpha_ir_{t-i}^2+\\sum_{j=1}^q\\beta_j\\sigma_{t-j}^2$；$\\sum\\alpha_i+\\sum\\beta_j<1$ 给出因果 ARMA($p,q$) 与有限收益方差。', 'GARCH($p,q$): $\\sigma_t^2=\\alpha_0+\\sum_{i=1}^p\\alpha_ir_{t-i}^2+\\sum_{j=1}^q\\beta_j\\sigma_{t-j}^2$; $\\sum\\alpha_i+\\sum\\beta_j<1$ gives causal ARMA($p,q$) and finite return variance.'),
              bi('不要混淆 ARCH(1) 分母 $1-\\alpha_1$ 与 GARCH(1,1) 分母 $1-\\alpha_1-\\beta_1$。', 'Do not confuse the ARCH(1) denominator $1-\\alpha_1$ with the GARCH(1,1) denominator $1-\\alpha_1-\\beta_1$.')
            ],
            formulas: [
              f('GARCH(1,1)', 'GARCH(1,1)', String.raw`\begin{aligned}
r_t&=\sigma_t\varepsilon_t\\
\sigma_t^2&=\alpha_0+\alpha_1r_{t-1}^2+\beta_1\sigma_{t-1}^2\\
&\alpha_0,\alpha_1,\beta_1\ge0,\quad \alpha_1+\beta_1<1
\end{aligned}`),
              f('平方表示', 'Squared representation', String.raw`r_t^2=\alpha_0+(\alpha_1+\beta_1)r_{t-1}^2+v_t-\beta_1v_{t-1}`),
              f('无条件方差', 'Unconditional variance', String.raw`\operatorname{Var}(r_t)=\frac{\alpha_0}{1-\alpha_1-\beta_1}\quad\text{(GARCH(1,1))}`)
            ],
            related: ['kp8-2', 'kp8-3', 'kp8-5']
          },
          {
            id: 'kp8-5',
            title: bi('ARMA–GARCH 与条件极大似然', 'ARMA–GARCH and Conditional MLE'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('似然', 'Likelihood')],
            source: 'Slide 8 · PPT pp.8–9',
            summary: bi('均值用 ARMA、方差用 GARCH；高斯 $\\varepsilon_t$ 下用条件似然联合估计参数。', 'ARMA for the mean, GARCH for the variance; under Gaussian $\\varepsilon_t$, jointly estimate parameters by conditional likelihood.'),
            corePoints: [
              bi('模型：$r_t=c+\\sum\\phi_ir_{t-i}+\\sum\\theta_jw_{t-j}+w_t$，$w_t=\\sigma_t\\varepsilon_t$，$\\sigma_t^2=\\alpha_0+\\sum\\alpha_ir_{t-i}^2+\\sum\\beta_j\\sigma_{t-j}^2$（或按题目用 $w$ 的平方）。', 'Model: $r_t=c+\\sum\\phi_ir_{t-i}+\\sum\\theta_jw_{t-j}+w_t$, $w_t=\\sigma_t\\varepsilon_t$, $\\sigma_t^2=\\alpha_0+\\sum\\alpha_ir_{t-i}^2+\\sum\\beta_j\\sigma_{t-j}^2$ (or $w^2$ as specified).'),
              bi('条件似然：给定 $\\eta$ 递推 $w_t$、$\\sigma_t^2$，$x_t\\mid\\mathcal F_{t-1}\\sim N(\\text{ARMA均值},\\sigma_t^2)$。', 'Conditional likelihood: given $\\eta$, recurse $w_t,\\sigma_t^2$ and $x_t\\mid\\mathcal F_{t-1}\\sim N(\\text{ARMA mean},\\sigma_t^2)$.'),
              bi('$\\ell(\\eta)=-\\frac12\\sum[\\log(2\\pi)+\\log\\sigma_t^2+w_t^2/\\sigma_t^2]$；约束 $|\\phi|<1,|\\theta|<1$，正性与 $\\alpha_1+\\beta_1<1$（或参数和 $<1$）。', '$\\ell(\\eta)=-\\frac12\\sum[\\log(2\\pi)+\\log\\sigma_t^2+w_t^2/\\sigma_t^2]$; constraints $|\\phi|<1,|\\theta|<1$, positivity, and $\\alpha_1+\\beta_1<1$ (or sum $<1$).')
            ],
            details: [
              bi('初始化：$s\\le0$ 时 $r_s=0,w_s=0,\\sigma_s^2=0$（或按题目）；从 $t=1$ 递推。', 'Initialization: for $s\\le0$, $r_s=0,w_s=0,\\sigma_s^2=0$ (or as instructed); recurse from $t=1$.'),
              bi('由于递推非线性，条件 MLE 无闭式解，需数值优化（Newton/BFGS/Fisher scoring）；标准误可由负 Hessian 近似。', 'Because recursion is nonlinear, conditional MLE has no closed form and needs numerical optimization (Newton/BFGS/Fisher scoring); approximate standard errors from the negative Hessian.'),
              bi('Final2025 Q4 模型用 $\\sigma_t^2=\\alpha_0+\\alpha_1w_{t-1}^2+\\beta_1\\sigma_{t-1}^2$（GARCH 在冲击 $w$ 上），注意看清方差方程用的是 $w$ 还是 $r$。', 'The Final2025 Q4 model uses $\\sigma_t^2=\\alpha_0+\\alpha_1w_{t-1}^2+\\beta_1\\sigma_{t-1}^2$ (GARCH on shocks $w$); check whether the variance equation uses $w$ or $r$.')
            ],
            formulas: [
              f('ARMA–GARCH', 'ARMA–GARCH', String.raw`\begin{aligned}
r_t&=c+\sum_{i=1}^{a}\phi_ir_{t-i}+\sum_{j=1}^{b}\theta_jw_{t-j}+w_t,\qquad w_t=\sigma_t\varepsilon_t\\
\sigma_t^2&=\alpha_0+\sum_{i=1}^{p}\alpha_ir_{t-i}^2+\sum_{j=1}^{q}\beta_j\sigma_{t-j}^2
\end{aligned}`),
              f('条件对数似然', 'Conditional log-likelihood', String.raw`\ell(\eta)=-\frac12\sum_{t=1}^{n}\left[\log(2\pi)+\log\sigma_t^2+\frac{w_t^2}{\sigma_t^2}\right],\qquad w_t=r_t-c-\sum\phi_ir_{t-i}-\sum\theta_jw_{t-j}`)
            ],
            related: ['kp8-4', 'kp8-6', 'kp6-4']
          },
          {
            id: 'kp8-6',
            title: bi('ARMA–GARCH 一步/两步预测', 'ARMA–GARCH One-step and Two-step Forecasts'),
            core: true,
            tags: [bi('高频', 'High-yield'), bi('预测', 'Forecasting')],
            source: 'Slide 8 · PPT pp.9–11',
            summary: bi('先反推 $w_n$，再用 ARMA 预测均值；用 GARCH 递推预测方差；高斯近似 PI。', 'Recover $w_n$, forecast the mean by ARMA, forecast variance by GARCH recursion, and use a Gaussian approximate PI.'),
            corePoints: [
              bi('反推冲击：$w_t^n=r_t-c-\\sum\\phi_ir_{t-i}^n-\\sum\\theta_jw_{t-j}^n$（$t\\le n$）。', 'Recover shocks: $w_t^n=r_t-c-\\sum\\phi_ir_{t-i}^n-\\sum\\theta_jw_{t-j}^n$ ($t\\le n$).'),
              bi('均值一步：$r_{n+1}^n=c+\\sum\\phi_ir_{n+1-i}^n+\\sum\\theta_jw_{n+1-j}^n$；未来冲击条件均值 0。', 'Mean one-step: $r_{n+1}^n=c+\\sum\\phi_ir_{n+1-i}^n+\\sum\\theta_jw_{n+1-j}^n$; future shocks have conditional mean 0.'),
              bi('方差一步：$\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$；波动率 $\\sigma=\\sqrt{\\sigma^2}$。', 'Variance one-step: $\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$; volatility $\\sigma=\\sqrt{\\sigma^2}$.'),
              bi('高斯近似 95% PI：$r_{n+1}^n\\pm1.96\\sigma_{n+1}^n$。', 'Gaussian approximate 95% PI: $r_{n+1}^n\\pm1.96\\sigma_{n+1}^n$.')
            ],
            details: [
              bi('Final2025 Q4 模型 $x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$：$x_{n+1}^n=\\phi x_n+\\theta w_n$；$x_{n+2}^n=\\phi^2x_n+\\phi\\theta w_n$（未来 $w$ 条件均值 0）。', 'Final2025 Q4 model $x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$: $x_{n+1}^n=\\phi x_n+\\theta w_n$; $x_{n+2}^n=\\phi^2x_n+\\phi\\theta w_n$ (future $w$ has conditional mean 0).'),
              bi('两步预测误差 $w_{n+2}+(\\phi+\\theta)w_{n+1}$；如问方差，用 $\\sigma_{n+2}^{2,n}+(\\phi+\\theta)^2\\sigma_{n+1}^{2,n}$，其中 $\\sigma_{n+2}^{2,n}=\\alpha_0+(\\alpha_1+\\beta_1)\\sigma_{n+1}^{2,n}$（GARCH on $w$ 情形）。', 'Two-step forecast error is $w_{n+2}+(\\phi+\\theta)w_{n+1}$; if variance is asked, use $\\sigma_{n+2}^{2,n}+(\\phi+\\theta)^2\\sigma_{n+1}^{2,n}$, where $\\sigma_{n+2}^{2,n}=\\alpha_0+(\\alpha_1+\\beta_1)\\sigma_{n+1}^{2,n}$ (GARCH on $w$).'),
              bi('课件例：$r_t=0.5r_{t-1}+0.5w_{t-1}+w_t$，$\\sigma_t^2=0.20+0.10w_{t-1}^2+0.50\\sigma_{t-1}^2$；$r_1=1,r_2=1,r_3=-1.5$ ⇒ $w_2=0,w_3=-2$；$\\sigma_2^2=0.4,\\sigma_3^2=0.4$；$r_4^3=-1.75,\\sigma_4^2=0.80$。', 'Slide example: $r_t=0.5r_{t-1}+0.5w_{t-1}+w_t$, $\\sigma_t^2=0.20+0.10w_{t-1}^2+0.50\\sigma_{t-1}^2$; $r_1=1,r_2=1,r_3=-1.5$ ⇒ $w_2=0,w_3=-2$; $\\sigma_2^2=0.4,\\sigma_3^2=0.4$; $r_4^3=-1.75,\\sigma_4^2=0.80$.')
            ],
            formulas: [
              f('均值一步', 'Mean one-step', String.raw`r_{n+1}^n=c+\sum_{i=1}^{a}\phi_ir_{n+1-i}^n+\sum_{j=1}^{b}\theta_jw_{n+1-j}^n`),
              f('方差一步', 'Variance one-step', String.raw`\sigma_{n+1}^{2,n}=\alpha_0+\sum_{i=1}^{p}\alpha_i(w_{n+1-i}^n)^2+\sum_{j=1}^{q}\beta_j\sigma_{n+1-j}^{2,n},\qquad \sigma_{n+1}^n=\sqrt{\sigma_{n+1}^{2,n}}`),
              f('95% PI', '95% PI', String.raw`r_{n+1}^n\pm1.96\,\sigma_{n+1}^n`)
            ],
            related: ['kp8-5', 'kp5-4', 'kp8-2']
          }
        ]
      }
    ]
  }
];

export const ALL_CHAPTERS = SUBJECTS.flatMap((subject) =>
  subject.chapters.map((chapter) => ({
    ...chapter,
    subjectId: subject.id,
    subjectName: subject.name
  }))
);

export const ALL_KPS = ALL_CHAPTERS.flatMap((chapter) =>
  chapter.knowledge.map((kp) => ({
    ...kp,
    chapterId: chapter.id,
    chapterNumber: chapter.number,
    chapterTitle: chapter.title,
    chapterShort: chapter.short,
    subjectId: chapter.subjectId,
    subjectName: chapter.subjectName
  }))
);

export const KNOWLEDGE_BY_ID = Object.fromEntries(ALL_KPS.map((kp) => [kp.id, kp]));
export const CHAPTER_BY_ID = Object.fromEntries(ALL_CHAPTERS.map((ch) => [ch.id, ch]));

export const PLAN_DAYS = [
  {
    id: 'day0',
    date: '12/15 周二晚',
    dateEn: 'Tue evening 12/15',
    label: 'Day 0',
    title: bi('摸底 + Slides 1–2 基础 + Slide 4 根与性质', 'Diagnose + Slides 1–2 basics + Slide 4 roots & properties'),
    focus: bi('先看结构、补齐早期概念，拿下 ARMA 根条件。', 'See structure first, fill early concepts, and master ARMA root conditions.'),
    tasks: [
      { id: 't0-1', minutes: 20, tag: bi('全局', 'Overview'), text: bi('浏览 Syllabus 与 2025 卷题型（仅参考），明确 PPT/作业才是主线', 'Skim the syllabus and 2025 paper structure (reference only); PPT examples and homework are the main line') },
      { id: 't0-2', minutes: 40, tag: bi('Slide 1–2', 'Slide 1–2'), text: bi('过公式速查 §1；默写六大特征、季节周期 m、弱平稳三条件、白噪声/3点MA/随机游走', 'Review formula sheet §1; write six features, seasonal period m, weak stationarity conditions, white noise/3-point MA/random walk') },
      { id: 't0-3', minutes: 20, tag: bi('HW1', 'HW1'), text: bi('做 HW1 Q1(a)(c)：趋势+季节哑变量回归；去趋势 vs 一阶差分', 'Do HW1 Q1(a)(c): trend + seasonal dummy regression; detrending vs first differencing') },
      { id: 't0-4', minutes: 55, tag: bi('Slide 4', 'Slide 4'), text: bi('闭卷完成 HW1 Q2(a)–(c)：因式分解、根位置、公因子约去、单位根；可加 2025 Q1(b) 参考练习', 'Closed-book HW1 Q2(a)–(c): factor polynomials, root positions, cancel common factors, unit roots; optional 2025 Q1(b) reference') },
      { id: 't0-5', minutes: 30, tag: bi('复盘', 'Review'), text: bi('整理错题本：概念错/计算错/表述错；写下 3 个记不住的公式贴便利贴', 'Update error log: concept/calculation/wording; write 3 hard-to-recall formulas on sticky notes') }
    ]
  },
  {
    id: 'day1',
    date: '12/16 周三',
    dateEn: 'Wed 12/16',
    label: 'Day 1',
    title: bi('Course Review + Slides 2/3/4 + 预测入门', 'Course Review + Slides 2/3/4 + Forecasting Basics'),
    focus: bi('抓老师强调点；ACF/PACF 与 BLP 基础练熟。', 'Capture the instructor’s emphasis; practice ACF/PACF and BLP basics.'),
    tasks: [
      { id: 't1-1', minutes: 90, tag: bi('课堂', 'Class'), text: bi('参加 Course Review：记录老师强调的考点、符号约定（θ 正负号）、PPT 例题与作业变体', 'Attend Course Review: note emphasized topics, sign conventions (θ), PPT examples and homework variants') },
      { id: 't1-2', minutes: 25, tag: bi('整理', 'Notes'), text: bi('把 Review 新增/强调内容补进公式速查与错题本', 'Add new/emphasized Review content to the formula sheet and error log') },
      { id: 't1-3', minutes: 35, tag: bi('Slide 3', 'Slide 3'), text: bi('过回归、残差诊断、确定性 vs 随机趋势、四种平滑器；检查 HW1 Q1(b)(d)', 'Review regression, residual diagnostics, deterministic vs stochastic trends, four smoothers; check HW1 Q1(b)(d)') },
      { id: 't1-4', minutes: 55, tag: bi('Slide 4', 'Slide 4'), text: bi('闭卷做 HW1 Q3：AR(2) 特征根、ψⱼ 通项、γ(h)/ρ(h) 通项；再算一组 MA(2)/ARMA(1,1) ACF', 'Closed-book HW1 Q3: AR(2) roots, closed-form ψⱼ and γ(h)/ρ(h); also compute one MA(2)/ARMA(1,1) ACF') },
      { id: 't1-5', minutes: 45, tag: bi('Slide 5', 'Slide 5'), text: bi('看公式表 §3；闭卷做 HW2 Q1（Durbin–Levinson）与 Q2（innovations）', 'Review formula sheet §3; closed-book HW2 Q1 (Durbin–Levinson) and Q2 (innovations)') },
      { id: 't1-6', minutes: 35, tag: bi('HW1', 'HW1'), text: bi('做 HW1 Q4：AR(1) 多步预测 + AR(2) 一步预测；核对 P=σ_w²Σψⱼ²', 'Do HW1 Q4: AR(1) multi-step and AR(2) one-step forecasts; check P=σ_w²Σψⱼ²') },
      { id: 't1-7', minutes: 20, tag: bi('默写', 'Recall'), text: bi('默写 ACF/PACF 识别表与预测误差分解；更新错题本', 'Write the ACF/PACF table and forecast-error decomposition from memory; update error log') }
    ]
  },
  {
    id: 'day2',
    date: '12/17 周四',
    dateEn: 'Thu 12/17',
    label: 'Day 2',
    title: bi('Slide 5/6 + Slide 7 ARIMA', 'Slides 5/6 + Slide 7 ARIMA'),
    focus: bi('预测与估计全覆盖；ARIMA 预测和 MSPE 拿稳。', 'Cover forecasting and estimation; secure ARIMA forecasts and MSPE.'),
    tasks: [
      { id: 't2-1', minutes: 40, tag: bi('Slide 5', 'Slide 5'), text: bi('HW1 Q5 + HW2 Q3：有限历史 ARMA(1,1) 预测、完整 vs 截断历史、MSPE 对比', 'HW1 Q5 + HW2 Q3: finite-history ARMA(1,1) forecast, complete vs truncated history, MSPE comparison') },
      { id: 't2-2', minutes: 50, tag: bi('Slide 6', 'Slide 6'), text: bi('公式表 §4：白纸写出 Yule–Walker、MA(1) 矩方程、exact ML/ULS/CLS 区别、AR(1) J(μ,φ)', 'Formula sheet §4: write Yule–Walker, MA(1) moment equation, exact ML/ULS/CLS differences, AR(1) J(μ,φ) on blank paper') },
      { id: 't2-3', minutes: 45, tag: bi('HW2', 'HW2'), text: bi('做 HW2 Q4/Q5（矩估计与可识别性、CLS 与精确似然）；选做 arma_worksheet/Tutorial10 关键题', 'Do HW2 Q4/Q5 (moment estimation & identifiability, CLS & exact likelihood); optional key problems from arma_worksheet/Tutorial10') },
      { id: 't2-4', minutes: 55, tag: bi('Slide 7', 'Slide 7'), text: bi('ARIMA 核心：因式分解定阶、ARIMA(1,1,0) 预测、ARIMA(0,1,1) EWMA/MSPE；完成 HW2 Q6', 'Core ARIMA: order by factorization, ARIMA(1,1,0) forecast, ARIMA(0,1,1) EWMA/MSPE; complete HW2 Q6') },
      { id: 't2-5', minutes: 35, tag: bi('Slide 7', 'Slide 7'), text: bi('ADF/KPSS 原假设与结论方向；Ljung–Box 自由度；AIC/AICc/BIC；残差诊断', 'ADF/KPSS nulls and decision directions; Ljung–Box df; AIC/AICc/BIC; residual diagnostics') },
      { id: 't2-6', minutes: 15, tag: bi('默写', 'Recall'), text: bi('默写 ARMA(1,1) 矩估计二次方程与 ψⱼ^(1)=Σψₖ；记录错题', 'Recall the ARMA(1,1) moment quadratic and ψⱼ^(1)=Σψₖ; log mistakes') }
    ]
  },
  {
    id: 'day3',
    date: '12/18 周五',
    dateEn: 'Fri 12/18',
    label: 'Day 3',
    title: bi('Slide 7 SARIMA + Slide 8 GARCH + 综合小模考', 'Slide 7 SARIMA + Slide 8 GARCH + Mixed Mini-mock'),
    focus: bi('补齐 SARIMA 与 GARCH；用 PPT/作业风格混合题训练。', 'Fill SARIMA and GARCH gaps; train on mixed PPT/homework-style questions.'),
    tasks: [
      { id: 't3-1', minutes: 35, tag: bi('Slide 7', 'Slide 7'), text: bi('SARIMA：Tutorial11 Q1（季度 airline 展开与一步预测）；掌握 (1+θB)(1+ΘBˢ) 交互滞后', 'SARIMA: Tutorial11 Q1 (quarterly airline expansion and one-step forecast); master interaction lags in (1+θB)(1+ΘBˢ)') },
      { id: 't3-2', minutes: 30, tag: bi('Slide 7', 'Slide 7'), text: bi('自相关误差回归 π(B)=θ⁻¹φ；GNP/varve/airline 案例的诊断与模型选择逻辑', 'Regression with ARMA errors π(B)=θ⁻¹φ; diagnostic and model-selection logic of GNP/varve/airline examples') },
      { id: 't3-3', minutes: 45, tag: bi('Slide 8', 'Slide 8'), text: bi('GARCH 定义与性质：ARCH(1)/GARCH(1,1) 无条件方差、平方收益 ARMA 表示；做 Tutorial11 Q2', 'GARCH definitions and properties: ARCH(1)/GARCH(1,1) unconditional variance, ARMA representation of squared returns; do Tutorial11 Q2') },
      { id: 't3-4', minutes: 25, tag: bi('Slide 8', 'Slide 8'), text: bi('从 t=0 初始化重算 Slide8 ARMA(1,1)–GARCH(1,1) 例题：w₁,w₂,w₃, σₜ², r₄³=-1.75, σ₄²=0.80', 'Recompute Slide8 ARMA(1,1)–GARCH(1,1) example from t=0: w₁,w₂,w₃, σₜ², r₄³=-1.75, σ₄²=0.80') },
      { id: 't3-5', minutes: 90, tag: bi('模考', 'Mock'), text: bi('综合小模考（PPT/作业混合 5–6 题）：HW1 Q3 + HW2 Q1/Q2 + HW2 Q5 + HW2 Q6 + GARCH 变体，限时完成', 'Mixed mini-mock (5–6 PPT/homework-style questions): HW1 Q3 + HW2 Q1/Q2 + HW2 Q5 + HW2 Q6 + GARCH variant, timed') },
      { id: 't3-6', minutes: 35, tag: bi('复盘', 'Review'), text: bi('批改并按概念/计算/表述统计失分；整理每类题的触发信号与模板', 'Mark and classify losses as concept/calculation/wording; summarize triggers and templates for each type') }
    ]
  },
  {
    id: 'day4',
    date: '12/19 周六',
    dateEn: 'Sat 12/19',
    label: 'Day 4',
    title: bi('错题 + 公式默写 + 最后扫尾', 'Error Log + Formula Recall + Final Sweep'),
    focus: bi('不再开新知识点；补齐全覆盖漏洞，早睡。', 'No new topics; close full-coverage gaps and sleep early.'),
    tasks: [
      { id: 't4-1', minutes: 40, tag: bi('错题', 'Errors'), text: bi('只做错题本上的题，遮住答案重做一遍', 'Redo only error-log questions with answers hidden') },
      { id: 't4-2', minutes: 30, tag: bi('默写', 'Recall'), text: bi('空白默写 Slides 1–8 公式骨架：ARMA(1,1)、ARIMA、GARCH、预测区间', 'Blank-page recall of Slides 1–8 formula skeleton: ARMA(1,1), ARIMA, GARCH, prediction intervals') },
      { id: 't4-3', minutes: 60, tag: bi('模考', 'Mock'), text: bi('第二套混合小测：HW1 Q5、HW2 Q2/Q3、2025 Q1/Q3、Tutorial11 变体中选 3–4 题', 'Second mixed mini-test: choose 3–4 from HW1 Q5, HW2 Q2/Q3, 2025 Q1/Q3, Tutorial11 variants') },
      { id: 't4-4', minutes: 30, tag: bi('Slide 1–3', 'Slide 1–3'), text: bi('概念扫尾：趋势 vs 季节 vs 周期、哑变量个数、去趋势 vs 差分、平滑 vs 预测、样本 ACF 参考线', 'Concept sweep: trend vs seasonality vs cycles, dummy count, detrending vs differencing, smoothing vs forecasting, sample ACF limits') },
      { id: 't4-5', minutes: 20, tag: bi('口述', 'Explain'), text: bi('对照全覆盖矩阵第三节，逐条口述 PPT 例题：条件 → 公式 → 结论', 'Using Section 3 of the coverage matrix, explain PPT examples aloud: condition → formula → conclusion') },
      { id: 't4-6', minutes: 15, tag: bi('考前', 'Exam'), text: bi('确认考场/时间/允许携带物品；准备计算器、文具、学生证；设闹钟', 'Confirm room/time/allowed items; prepare calculator, stationery, student ID; set alarms') },
      { id: 't4-7', minutes: 20, tag: bi('休息', 'Rest'), text: bi('晚上只看公式表与错题本，不刷新题，23:00 前睡', 'In the evening only review formula sheet and error log; no new problems; sleep before 23:00') }
    ]
  }
];

export const FORMULA_CATEGORIES = [
  { key: 'stationarity', label: bi('平稳与相关', 'Stationarity & Correlation') },
  { key: 'arma', label: bi('ARMA', 'ARMA') },
  { key: 'forecast', label: bi('预测', 'Forecasting') },
  { key: 'estimation', label: bi('估计', 'Estimation') },
  { key: 'arima', label: bi('ARIMA/SARIMA', 'ARIMA/SARIMA') },
  { key: 'garch', label: bi('GARCH', 'GARCH') }
];

export const FORMULA_CARDS = [
  {
    id: 'f1', categoryKey: 'stationarity', category: bi('平稳与相关', 'Stationarity & Correlation'),
    title: bi('弱平稳与自协方差', 'Weak Stationarity and Autocovariance'),
    latex: String.raw`\begin{aligned}
&E(x_t)=\mu\ \text{(constant)}\\
&\gamma(s,t)=\gamma(s-t)=\gamma(h)\\
&\gamma(0)=\operatorname{Var}(x_t)<\infty
\end{aligned}`,
    note: bi('$\\gamma(h)=\\gamma(-h)$，$\\rho(h)=\\gamma(h)/\\gamma(0)$，$|\\rho(h)|\\le1$。', '$\\gamma(h)=\\gamma(-h)$, $\\rho(h)=\\gamma(h)/\\gamma(0)$, $|\\rho(h)|\\le1$.')
  },
  {
    id: 'f2', categoryKey: 'stationarity', category: bi('平稳与相关', 'Stationarity & Correlation'),
    title: bi('样本 ACF 与参考线', 'Sample ACF and Reference Limits'),
    latex: String.raw`\hat\gamma(h)=\frac1n\sum_{t=h+1}^{n}(x_t-\bar x)(x_{t-h}-\bar x),\qquad
\hat\rho(h)=\frac{\hat\gamma(h)}{\hat\gamma(0)}`,
    note: bi('参考线 $\\pm1.96/\\sqrt n$（常用 $\\pm2/\\sqrt n$）；$n=100$ 时约 $\\pm0.196$。点态近似，不是联合检验。', 'Limits $\\pm1.96/\\sqrt n$ (often $\\pm2/\\sqrt n$); about $\\pm0.196$ for $n=100$. Pointwise, not a joint test.')
  },
  {
    id: 'f3', categoryKey: 'stationarity', category: bi('平稳与相关', 'Stationarity & Correlation'),
    title: bi('Ljung–Box', 'Ljung–Box'),
    latex: String.raw`Q=n(n+2)\sum_{h=1}^{H}\frac{\hat\rho(h)^2}{n-h}`,
    note: bi('白噪声下 $\\approx\\chi_H^2$；拟合 ARMA($p,q$) 后 $\\approx\\chi_{H-p-q}^2$。大 $Q$（小 p 值）拒绝无自相关。', 'Under white noise $\\approx\\chi_H^2$; after fitting ARMA($p,q$), $\\approx\\chi_{H-p-q}^2$. Large $Q$ (small p) rejects no autocorrelation.')
  },
  {
    id: 'f4', categoryKey: 'stationarity', category: bi('平稳与相关', 'Stationarity & Correlation'),
    title: bi('随机游走与 3 点 MA', 'Random Walk and 3-point MA'),
    latex: String.raw`\begin{aligned}
\text{Random walk: }&x_t=x_{t-1}+w_t,\quad \operatorname{Var}(x_t)=t\sigma_w^2\\
& \operatorname{Cov}(x_s,x_t)=\min(s,t)\sigma_w^2\\
\text{3-point MA: }&\gamma(0)=\sigma_w^2/3,\ \gamma(\pm1)=2\sigma_w^2/9,\ \gamma(\pm2)=\sigma_w^2/9
\end{aligned}`,
    note: bi('随机游走不平稳，差分后为白噪声。', 'A random walk is nonstationary; its first difference is white noise.')
  },
  {
    id: 'f5', categoryKey: 'arma', category: bi('ARMA', 'ARMA'),
    title: bi('ARMA 与根条件', 'ARMA and Root Conditions'),
    latex: String.raw`\phi(B)x_t=\theta(B)w_t`,
    note: bi('因果：$\\phi(z)=0$ 的根 $|z|>1$；可逆：$\\theta(z)=0$ 的根 $|z|>1$。有公因子先约去；弱平稳不等于因果平稳。', 'Causal: roots of $\\phi(z)=0$ satisfy $|z|>1$; invertible: roots of $\\theta(z)=0$ satisfy $|z|>1$. Cancel common factors; weak stationarity ≠ causal stationarity.')
  },
  {
    id: 'f6', categoryKey: 'arma', category: bi('ARMA', 'ARMA'),
    title: bi('ARMA(1,1) 的 ψ 与 ACF', 'ψ and ACF of ARMA(1,1)'),
    latex: String.raw`\begin{aligned}
\psi_0&=1,\quad \psi_j=(\phi+\theta)\phi^{j-1}\ (j\ge1)\\
\gamma(0)&=\frac{1+2\phi\theta+\theta^2}{1-\phi^2}\sigma_w^2\\
\gamma(1)&=\phi\gamma(0)+\theta\sigma_w^2\\
\gamma(h)&=\phi\gamma(h-1)\quad(h\ge2)\\
\rho(1)&=\frac{(\phi+\theta)(1+\phi\theta)}{1+2\phi\theta+\theta^2}
\end{aligned}`,
    note: bi('$\\rho(h)=\\phi^{h-1}\\rho(1)\\ (h\\ge1)$。', '$\\rho(h)=\\phi^{h-1}\\rho(1)\\ (h\\ge1)$.')
  },
  {
    id: 'f7', categoryKey: 'arma', category: bi('ARMA', 'ARMA'),
    title: bi('MA(q)、AR(1)、AR(2) ACF', 'ACF for MA(q), AR(1), AR(2)'),
    latex: String.raw`\begin{aligned}
\text{MA}(q):\quad &\gamma(h)=\sigma_w^2\sum_{j=0}^{q-h}\theta_j\theta_{j+h}\ (h\le q),\quad h>q:0\\
\text{AR}(1):\quad &\gamma(0)=\frac{\sigma_w^2}{1-\phi^2},\quad \rho(h)=\phi^{|h|}\\
\text{AR}(2):\quad &\rho(1)=\frac{\phi_1}{1-\phi_2},\quad \rho(h)=\phi_1\rho(h-1)+\phi_2\rho(h-2)
\end{aligned}`,
    note: bi('AR(2) 初始：$\\rho(2)=\\phi_1\\rho(1)+\\phi_2$。', 'AR(2) initial: $\\rho(2)=\\phi_1\\rho(1)+\\phi_2$.')
  },
  {
    id: 'f8', categoryKey: 'arma', category: bi('ARMA', 'ARMA'),
    title: bi('ACF / PACF 识别表', 'ACF / PACF Identification Table'),
    latex: String.raw`\begin{array}{c|cc}
 & \text{ACF} & \text{PACF}\\ \hline
\text{AR}(p) & \text{tails off} & \text{cuts off at }p\\
\text{MA}(q) & \text{cuts off at }q & \text{tails off}\\
\text{ARMA}(p,q) & \text{tails off} & \text{tails off}
\end{array}`,
    note: bi('样本图不会精确截尾，只是线索。', 'Sample plots do not cut off exactly; they are only clues.')
  },
  {
    id: 'f9', categoryKey: 'forecast', category: bi('预测', 'Forecasting'),
    title: bi('有限历史 BLP', 'Finite-history BLP'),
    latex: String.raw`\begin{aligned}
\Gamma a&=c,\qquad x_{n+m}^n=a^\top x\\
P_{n+m}^n&=\gamma(0)-c^\top\Gamma^{-1}c\\
E[(x_{n+m}-x_{n+m}^n)x_k]&=0
\end{aligned}`,
    note: bi('$\\Gamma=\\operatorname{Cov}(x,x)$，$c=\\operatorname{Cov}(x,x_{n+m})$，$x=(x_n,\\dots,x_1)^\\top$。', '$\\Gamma=\\operatorname{Cov}(x,x)$, $c=\\operatorname{Cov}(x,x_{n+m})$, $x=(x_n,\\dots,x_1)^\\top$.')
  },
  {
    id: 'f10', categoryKey: 'forecast', category: bi('预测', 'Forecasting'),
    title: bi('Durbin–Levinson', 'Durbin–Levinson'),
    latex: String.raw`\begin{aligned}
\phi_{nn}&=\frac{\rho(n)-\sum_{k=1}^{n-1}\phi_{n-1,k}\rho(n-k)}{1-\sum_{k=1}^{n-1}\phi_{n-1,k}\rho(k)}\\
\phi_{nk}&=\phi_{n-1,k}-\phi_{nn}\phi_{n-1,n-k}\\
P_{n+1}^n&=P_n^{n-1}(1-\phi_{nn}^2)
\end{aligned}`,
    note: bi('$\\phi_{nn}$ 是 lag $n$ 样本 PACF；$P_1^0=\\gamma(0)$。', '$\\phi_{nn}$ is the lag-$n$ sample PACF; $P_1^0=\\gamma(0)$.')
  },
  {
    id: 'f11', categoryKey: 'forecast', category: bi('预测', 'Forecasting'),
    title: bi('完整历史预测与 MSPE', 'Complete-history Forecast and MSPE'),
    latex: String.raw`\begin{aligned}
x_{n+m}-x_{n+m}^n&=\sum_{j=0}^{m-1}\psi_j w_{n+m-j}\\
P_{n+m}^n&=\sigma_w^2\sum_{j=0}^{m-1}\psi_j^2\\
\text{95\% PI: }&x_{n+m}^n\pm1.96\sqrt{P_{n+m}^n}
\end{aligned}`,
    note: bi('一步 MSPE $=\\sigma_w^2$；截断预测按题目初始化，是近似。', 'One-step MSPE $=\\sigma_w^2$; truncated forecasts initialize as instructed and are approximate.')
  },
  {
    id: 'f12', categoryKey: 'forecast', category: bi('预测', 'Forecasting'),
    title: bi('AR(1) 多步预测', 'AR(1) Multi-step Forecast'),
    latex: String.raw`\begin{aligned}
x_{n+m}^n&=\mu+\phi^m(x_n-\mu)\\
P_{n+m}^n&=\sigma_w^2\frac{1-\phi^{2m}}{1-\phi^2}
\end{aligned}`,
    note: bi('AR($p$) 多步：固定起点递归代换。', 'AR($p$) multi-step: recursive substitution at a fixed origin.')
  },
  {
    id: 'f13', categoryKey: 'estimation', category: bi('估计', 'Estimation'),
    title: bi('Yule–Walker', 'Yule–Walker'),
    latex: String.raw`\begin{aligned}
\Gamma_p\varphi&=\gamma_p,\qquad \sigma_w^2=\gamma(0)-\varphi^\top\gamma_p\\
\hat\varphi&=\hat\Gamma_p^{-1}\hat\gamma_p\\
\hat\varphi&=\hat R_p^{-1}\hat\rho_p,\qquad \hat\sigma_w^2=\hat\gamma(0)(1-\hat\rho_p^\top\hat R_p^{-1}\hat\rho_p)
\end{aligned}`,
    note: bi('$\\Gamma_p(jk)=\\gamma(j-k)$；样本 PACF 参考限 $\\pm1.96/\\sqrt n$。', '$\\Gamma_p(jk)=\\gamma(j-k)$; sample PACF reference limits $\\pm1.96/\\sqrt n$.')
  },
  {
    id: 'f14', categoryKey: 'estimation', category: bi('估计', 'Estimation'),
    title: bi('MA(1) 矩估计', 'MA(1) Moment Estimation'),
    latex: String.raw`\begin{aligned}
\rho(1)&=\frac{\theta}{1+\theta^2}=r\\
&r\theta^2-\theta+r=0,\qquad \text{discriminant }1-4r^2\\
\theta&=\frac{1-\sqrt{1-4r^2}}{2r}\quad\text{(invertible root)}
\end{aligned}`,
    note: bi('$|r|>1/2$ 无实根；$|r|=1/2$ 在不可逆边界。', '$|r|>1/2$: no real root; $|r|=1/2$: noninvertible boundary.')
  },
  {
    id: 'f15', categoryKey: 'estimation', category: bi('估计', 'Estimation'),
    title: bi('Exact ML / ULS / CLS', 'Exact ML / ULS / CLS'),
    latex: String.raw`\begin{aligned}
x_t\mid x_{1:t-1}&\sim N(x_t^{t-1},\sigma_w^2r_t)\\
-2\ell&=C+n\log\sigma_w^2+\sum\log r_t+\frac{S}{\sigma_w^2}\\
J(\eta)&=\log\frac{S}{n}+\frac1n\sum\log r_t
\end{aligned}`,
    note: bi('ULS 最小化 $S$ 但省略 $\\sum\\log r_t$；CLS 条件于初值，min $\\sum w_t^2$，AR($p$) 为 OLS。exact ML 保留初始分布。', 'ULS minimizes $S$ but omits $\\sum\\log r_t$; CLS conditions on initial values, minimizes $\\sum w_t^2$, and is OLS for AR($p$). Exact ML keeps the initial distribution.')
  },
  {
    id: 'f16', categoryKey: 'estimation', category: bi('估计', 'Estimation'),
    title: bi('渐近区间与过拟合', 'Asymptotic Intervals and Overfitting'),
    latex: String.raw`\begin{aligned}
\sqrt n(\hat\beta-\beta)&\to N(0,\sigma_w^2\Gamma_{p,q}^{-1})\\
\hat\beta_j&\pm1.96\sqrt{\frac{\sigma_w^2}{n}(\Gamma^{-1})_{jj}}\\
\text{AR(1): }\operatorname{Var}(\hat\phi)&\approx\frac{1-\phi^2}{n}\\
\text{MA(1): }\operatorname{Var}(\hat\theta)&\approx\frac{1-\theta^2}{n}
\end{aligned}`,
    note: bi('多余参数抬高方差；ARMA(1,1) 当 $\\phi\\approx-\\theta$ 时高不确定性。', 'Extra parameters inflate variance; ARMA(1,1) has high uncertainty when $\\phi\\approx-\\theta$.')
  },
  {
    id: 'f17', categoryKey: 'arima', category: bi('ARIMA/SARIMA', 'ARIMA/SARIMA'),
    title: bi('ARIMA 预测与 MSPE', 'ARIMA Forecast and MSPE'),
    latex: String.raw`\begin{aligned}
\phi(B)(1-B)^d x_t&=\delta+\theta(B)w_t\\
x_{n+m}^n&=x_n+\sum_{j=1}^{m}y_{n+j}^n\quad(d=1)\\
\psi^{(d)}(z)&=\frac{\theta(z)}{(1-z)^d\phi(z)},\qquad
P_{n+m}^n=\sigma_w^2\sum_{j=0}^{m-1}(\psi_j^{(d)})^2\\
d=1:\quad &\psi_j^{(1)}=\sum_{k=0}^{j}\psi_k
\end{aligned}`,
    note: bi('随机游走带漂移：$x_{n+m}^n=x_n+m\\delta$，$P=m\\sigma_w^2$。', 'Random walk with drift: $x_{n+m}^n=x_n+m\\delta$, $P=m\\sigma_w^2$.')
  },
  {
    id: 'f18', categoryKey: 'arima', category: bi('ARIMA/SARIMA', 'ARIMA/SARIMA'),
    title: bi('ARIMA(0,1,1) 与 EWMA', 'ARIMA(0,1,1) and EWMA'),
    latex: String.raw`\begin{aligned}
x_t&=x_{t-1}+w_t-\lambda w_{t-1},\quad |\lambda|<1\\
w_n&=\sum_{j\ge0}\lambda^j y_{n-j}\\
x_{n+m}^n&=x_n-\lambda w_n\quad\text{(flat)}\\
P_{n+m}^n&=\sigma_w^2[1+(m-1)(1-\lambda)^2]\\
\text{EWMA: }x_{n+1}^n&=(1-\lambda)x_n+\lambda x_n^{n-1}
\end{aligned}`,
    note: bi('平坦点预测不代表恒定预测不确定性。', 'A flat point forecast does not imply constant forecast uncertainty.')
  },
  {
    id: 'f19', categoryKey: 'arima', category: bi('ARIMA/SARIMA', 'ARIMA/SARIMA'),
    title: bi('ADF 与 KPSS', 'ADF and KPSS'),
    latex: String.raw`\begin{aligned}
\text{ADF: }&H_0:\text{unit root};\quad p<0.05\Rightarrow\text{no differencing}\\
\text{KPSS: }&H_0:\text{stationary};\quad p<0.05\Rightarrow\text{difference}
\end{aligned}`,
    note: bi('ADF 控制欠差分错误；KPSS 控制过差分错误。DF 统计量用非标准临界值；不拒绝 $\\ne$ 证明。', 'ADF controls under-differencing error; KPSS controls over-differencing error. DF uses nonstandard critical values; non-rejection $\\ne$ proof.')
  },
  {
    id: 'f20', categoryKey: 'arima', category: bi('ARIMA/SARIMA', 'ARIMA/SARIMA'),
    title: bi('乘法 SARIMA', 'Multiplicative SARIMA'),
    latex: String.raw`\begin{aligned}
&\phi(B)\Phi_P(B^s)(1-B)^d(1-B^s)^D x_t=\delta+\theta(B)\Theta_Q(B^s)w_t\\
&\text{ARIMA}(p,d,q)\times(P,D,Q)_s\\
&\text{Seasonal AR(1): }\rho(ks)=\Phi^k,\ \text{other positive lags }0\\
&\text{Seasonal MA(1): }\rho(s)=\frac{\Theta}{1+\Theta^2},\ \text{others }0
\end{aligned}`,
    note: bi('展开 $(1+\\theta B)(1+\\Theta B^s)=1+\\theta B+\\Theta B^s+\\theta\\Theta B^{s+1}$，别漏交互滞后。', 'Expand $(1+\\theta B)(1+\\Theta B^s)=1+\\theta B+\\Theta B^s+\\theta\\Theta B^{s+1}$; do not drop the interaction lag.')
  },
  {
    id: 'f21', categoryKey: 'garch', category: bi('GARCH', 'GARCH'),
    title: bi('ARCH(1) 与平方收益', 'ARCH(1) and Squared Returns'),
    latex: String.raw`\begin{aligned}
r_t&=\sigma_t\varepsilon_t,\qquad \sigma_t^2=\alpha_0+\alpha_1r_{t-1}^2\\
E(r_t)&=0,\qquad \operatorname{Var}(r_t)=\frac{\alpha_0}{1-\alpha_1}\\
&\operatorname{Cov}(r_t,r_{t-k})=0\\
r_t^2&=\alpha_0+\alpha_1r_{t-1}^2+v_t,\qquad \rho_{r^2}(k)=\alpha_1^k\\
&\operatorname{Var}(r_t^2)<\infty\iff 3\alpha_1^2<1
\end{aligned}`,
    note: bi('条件方差时变但无条件方差常数；波动聚集来自 $r_t^2$。', 'Conditional variance varies while unconditional variance is constant; volatility clustering lives in $r_t^2$.')
  },
  {
    id: 'f22', categoryKey: 'garch', category: bi('GARCH', 'GARCH'),
    title: bi('GARCH(p,q) 与平稳', 'GARCH(p,q) and Stationarity'),
    latex: String.raw`\begin{aligned}
\sigma_t^2&=\alpha_0+\sum_{i=1}^{p}\alpha_ir_{t-i}^2+\sum_{j=1}^{q}\beta_j\sigma_{t-j}^2\\
&\sum\alpha_i+\sum\beta_j<1\\
\text{GARCH(1,1): }\operatorname{Var}(r_t)&=\frac{\alpha_0}{1-\alpha_1-\beta_1}\\
r_t^2&=\alpha_0+(\alpha_1+\beta_1)r_{t-1}^2+v_t-\beta_1v_{t-1}
\end{aligned}`,
    note: bi('$r_t^2$ 为因果 ARMA($p,q$)；别漏 $\\beta_1$ 对分母的贡献。', '$r_t^2$ is causal ARMA($p,q$); do not omit $\\beta_1$ from the denominator.')
  },
  {
    id: 'f23', categoryKey: 'garch', category: bi('GARCH', 'GARCH'),
    title: bi('ARMA–GARCH 条件 MLE', 'ARMA–GARCH Conditional MLE'),
    latex: String.raw`\begin{aligned}
r_t&=c+\sum\phi_ir_{t-i}+\sum\theta_jw_{t-j}+w_t,\qquad w_t=\sigma_t\varepsilon_t\\
\sigma_t^2&=\alpha_0+\sum\alpha_ir_{t-i}^2+\sum\beta_j\sigma_{t-j}^2\quad(\text{or }w^2)\\
\ell(\eta)&=-\frac12\sum_{t=1}^{n}\left[\log(2\pi)+\log\sigma_t^2+\frac{w_t^2}{\sigma_t^2}\right]
\end{aligned}`,
    note: bi('约束正性、$|\\phi|<1$、$|\\theta|<1$、$\\sum\\alpha+\\sum\\beta<1$；数值优化。', 'Constraints: positivity, $|\\phi|<1$, $|\\theta|<1$, $\\sum\\alpha+\\sum\\beta<1$; numerical optimization.')
  },
  {
    id: 'f24', categoryKey: 'garch', category: bi('GARCH', 'GARCH'),
    title: bi('ARMA–GARCH 预测', 'ARMA–GARCH Forecasting'),
    latex: String.raw`\begin{aligned}
w_t^n&=r_t-c-\sum\phi_ir_{t-i}^n-\sum\theta_jw_{t-j}^n\\
r_{n+1}^n&=c+\sum\phi_ir_{n+1-i}^n+\sum\theta_jw_{n+1-j}^n\\
\sigma_{n+1}^{2,n}&=\alpha_0+\sum\alpha_i(w_{n+1-i}^n)^2+\sum\beta_j\sigma_{n+1-j}^{2,n}\\
\text{95\% PI: }&r_{n+1}^n\pm1.96\,\sigma_{n+1}^n
\end{aligned}`,
    note: bi('未来冲击条件均值 0；GARCH 主要影响方差/区间。', 'Future shocks have conditional mean 0; GARCH mainly affects variance/intervals.')
  }
];

export const QUESTION_TEMPLATES = [
  {
    id: 'tpl1', number: 'A',
    title: bi('回归、残差诊断与模型设定', 'Regression, Diagnostics and Model Setup'),
    kicker: 'Regression & diagnostics',
    chapters: ['ch1', 'ch2', 'ch3'],
    match: bi('HW1 Q1(a)–(d)；PPT Slide 1/3 例题', 'HW1 Q1(a)–(d); PPT Slide 1/3 examples'),
    when: bi('题目给月度/季节数据、残差图、ACF/PACF，要求写回归、诊断残差、区分去趋势与差分、判断平滑能否实时计算。', 'Given monthly/seasonal data, residual plots, ACF/PACF: write a regression, diagnose residuals, distinguish detrending vs differencing, and judge whether smoothing can be computed in real time.'),
    steps: [
      bi('写模型：$x_t=$ 趋势项 $+$ 季节哑变量 $+$ 其他预测变量 $+\\varepsilon_t$；说明参考季节、$s-1$ 个哑变量与总参数个数。', 'Write the model: $x_t=$ trend $+$ seasonal dummies $+$ other predictors $+\\varepsilon_t$; state the reference season, $s-1$ dummies, and total parameter count.'),
      bi('判断结构：从时间图说 level/trend/seasonality/cyclic/changing variation/outliers；由频率定季节周期 $m$。', 'Identify structure from the time plot: level/trend/seasonality/cycles/changing variation/outliers; determine seasonal period $m$ from frequency.'),
      bi('残差诊断：残差时间图 → 残差 ACF → Ljung–Box；超参考线说明仍有依赖，提候选 AR/MA 模型并说明图不能证明模型正确。', 'Residual diagnostics: time plot → ACF → Ljung–Box; exceeding bands suggests remaining dependence; propose candidate AR/MA models and note plots cannot prove correctness.'),
      bi('去趋势 vs 差分：确定性趋势已知 $\\alpha,\\beta$ ⇒ $Z_t-\\alpha-\\beta t$ 平稳；差分 ⇒ $\\beta+\\nabla U_t$ 引入人为 MA(1) 相关，若趋势确定则不必差分。', 'Detrending vs differencing: known deterministic $\\alpha,\\beta$ ⇒ $Z_t-\\alpha-\\beta t$ is stationary; differencing gives $\\beta+\\nabla U_t$ with artificial MA(1) dependence, so differencing is unnecessary if the trend is deterministic.'),
      bi('平滑 vs 预测：中心移动平均用到 $t+1$ 观测，不能在时刻 $t$ 实时计算；历史平滑 $\\ne$ 起点预测。', 'Smoothing vs forecasting: a centered MA uses observation $t+1$ and cannot be computed at time $t$; historical smoothing $\\ne$ origin-based forecasting.')
    ],
    pitfalls: [
      bi('季节哑变量写成 $s$ 个而非 $s-1$ 个（虚拟变量陷阱）。', 'Using $s$ seasonal dummies instead of $s-1$ (dummy-variable trap).'),
      bi('把残差图“看起来没问题”当成模型正确的证明。', 'Treating “residuals look fine” as proof that the model is correct.'),
      bi('忽略差分确定性趋势会制造人为依赖。', 'Forgetting that differencing a deterministic trend creates artificial dependence.')
    ]
  },
  {
    id: 'tpl2', number: 'B',
    title: bi('模型性质：因果平稳、可逆与化简', 'Model Properties: Causality, Invertibility and Simplification'),
    kicker: 'Causality, invertibility & simplification',
    chapters: ['ch2', 'ch4', 'ch7'],
    match: bi('HW1 Q2；2025 Q1（参考）', 'HW1 Q2; 2025 Q1 (reference)'),
    when: bi('题目给 ARMA 展开式或带公因子的模型，要求判断因果平稳、可逆、化简、识别阶数或单位根。', 'Given an expanded ARMA or a model with common factors: determine causal stationarity, invertibility, simplification, orders or unit roots.'),
    steps: [
      bi('写成 $\\phi(B)x_t=\\theta(B)w_t$，列出 $\\phi(z)$、$\\theta(z)$。', 'Write $\\phi(B)x_t=\\theta(B)w_t$ and list $\\phi(z)$, $\\theta(z)$.'),
      bi('因式分解求根：所有 $\\phi$ 根 $|z|>1$ ⇒ 因果平稳；若有根在单位圆上或内 ⇒ 非因果平稳（说明单位根/非平稳或依赖未来）。', 'Factor and find roots: all $\\phi$ roots $|z|>1$ ⇒ causal stationary; a root on or inside the unit circle ⇒ not causal stationary (unit root/nonstationary or future dependence).'),
      bi('所有 $\\theta$ 根 $|z|>1$ ⇒ 可逆；否则不可逆（指出根的位置）。', 'All $\\theta$ roots $|z|>1$ ⇒ invertible; otherwise noninvertible (state root locations).'),
      bi('若 $\\phi,\\theta$ 有公因子：约去并写出最小阶 ARMA($p,q$)；若单位根可写成 ARIMA($p,d,q$) 并说明差分后序列性质。', 'If $\\phi,\\theta$ have common factors: cancel and write minimal ARMA($p,q$); if a unit root exists, write ARIMA($p,d,q$) and describe the differenced series.'),
      bi('结论句：逐项回答“因果平稳？可逆？能否化简？化简后是什么？”', 'Conclusion sentence: answer “causal stationary? invertible? simplifiable? simplified form?” one by one.')
    ],
    pitfalls: [
      bi('把 AR 多项式根条件与特征方程根混淆：$\\phi(z)=0$ 的根要 $|z|>1$。', 'Confusing AR polynomial roots with characteristic-equation roots: roots of $\\phi(z)=0$ must satisfy $|z|>1$.'),
      bi('只写结论不写根的位置与理由（丢步骤分）。', 'Giving only conclusions without roots/reasons loses method marks.'),
      bi('忘记检查公因子导致阶数虚高。', 'Missing common factors inflates the apparent orders.')
    ]
  },
  {
    id: 'tpl3', number: 'C',
    title: bi('ACF/PACF 识别与 ACF 计算', 'ACF/PACF Identification and ACF Computation'),
    kicker: 'ACF computation & identification',
    chapters: ['ch2', 'ch4'],
    match: bi('HW1 Q3；PPT Slide 4 例 3.14/ACF 图', 'HW1 Q3; PPT Slide 4 Example 3.14/ACF plots'),
    when: bi('题目要求解释 ACF/PACF 识别规则，或对 MA($q$)/ARMA/AR(2) 计算 $\\rho(h)$、$\\gamma(h)$ 通项。', 'Explain ACF/PACF identification rules, or compute $\\rho(h)$ and closed-form $\\gamma(h)$ for MA($q$)/ARMA/AR(2).'),
    steps: [
      bi('识别表先写清：AR($p$) ACF 拖尾 PACF 在 $p$ 后截尾；MA($q$) ACF 在 $q$ 后截尾 PACF 拖尾；ARMA 均拖尾。', 'State the table: AR($p$) ACF tails off, PACF cuts off after $p$; MA($q$) ACF cuts off after $q$, PACF tails off; ARMA both tail off.'),
      bi('MA($q$)：$\\gamma(h)=\\sigma_w^2\\sum_{j=0}^{q-h}\\theta_j\\theta_{j+h}$（$\\theta_0=1$），$h>q$ 为 0，再除以 $\\gamma(0)$。', 'MA($q$): $\\gamma(h)=\\sigma_w^2\\sum_{j=0}^{q-h}\\theta_j\\theta_{j+h}$ ($\\theta_0=1$), zero for $h>q$, then divide by $\\gamma(0)$.'),
      bi('AR/ARMA：先算 $\\psi_j$（$\\psi_0=1$，匹配系数/递推），或用模型乘 $x_{t-h}$ 取期望。', 'AR/ARMA: compute $\\psi_j$ first ($\\psi_0=1$, coefficient matching/recursion), or multiply the model by $x_{t-h}$ and take expectations.'),
      bi('初始滞后 $h\\le q$ 必须保留 $\\theta\\sigma_w^2$ 交叉项；$h>q$ 才用齐次递推 $\\gamma(h)=\\sum\\phi_k\\gamma(h-k)$。', 'Initial lags $h\\le q$ must keep the $\\theta\\sigma_w^2$ cross term; only for $h>q$ use the homogeneous recursion $\\gamma(h)=\\sum\\phi_k\\gamma(h-k)$.'),
      bi('归一化并给出所有 $h\\ge0$ 或通项；最后检查 $|\\rho(h)|\\le1$、MA 截尾位置、AR 指数/振荡衰减。', 'Normalize and give all $h\\ge0$ or a closed form; check $|\\rho(h)|\\le1$, MA cutoff, and AR exponential/oscillating decay.')
    ],
    pitfalls: [
      bi('ARMA(1,1) 误把 $\\rho(1)$ 写成 $\\phi+\\theta$，忘记除以 $\\gamma(0)$。', 'Writing $\\rho(1)=\\phi+\\theta$ for ARMA(1,1) and forgetting division by $\\gamma(0)$.'),
      bi('ARMA(2,1) 一开始就用齐次递推，漏掉初始交叉项。', 'Applying homogeneous recursion immediately for ARMA(2,1) and missing initial cross terms.'),
      bi('符号约定：$\\theta$ 正负号按题目模型，不能混用公式。', 'Sign convention: follow the $\\theta$ sign in the question; do not mix formulas.')
    ]
  },
  {
    id: 'tpl4', number: 'D',
    title: bi('预测：BLP、Durbin–Levinson 与 innovations', 'Forecasting: BLP, Durbin–Levinson and Innovations'),
    kicker: 'Forecasting toolbox',
    chapters: ['ch5'],
    match: bi('HW1 Q4–Q5；HW2 Q1–Q3', 'HW1 Q4–Q5; HW2 Q1–Q3'),
    when: bi('题目给自协方差/观测，要求求一步/多步预测、MSPE、有限历史 BLP、完整 vs 截断预测。', 'Given autocovariances/observations: find one-step/multi-step forecasts, MSPE, finite-history BLP, complete vs truncated forecasts.'),
    steps: [
      bi('明确信息集与 horizon：$x_{n+m}^n$ 只用起点 $n$ 之前信息；先判断有限历史还是完整历史。', 'Clarify information set and horizon: $x_{n+m}^n$ uses only information up to origin $n$; decide finite vs complete history.'),
      bi('有限历史：中心化，构造 $\\Gamma=\\operatorname{Cov}(x,x)$、$c=\\operatorname{Cov}(x,x_{n+m})$，解 $\\Gamma a=c$，预测 $a^\\top x$，MSPE $=\\gamma(0)-c^\\top\\Gamma^{-1}c$。', 'Finite history: center, build $\\Gamma=\\operatorname{Cov}(x,x)$, $c=\\operatorname{Cov}(x,x_{n+m})$, solve $\\Gamma a=c$, forecast $a^\\top x$, MSPE $=\\gamma(0)-c^\\top\\Gamma^{-1}c$.'),
      bi('Durbin–Levinson：由 $\\rho$ 递推 $\\phi_{nn}$、$\\phi_{nk}$、$P$；$\\phi_{nn}$ 即样本 PACF。', 'Durbin–Levinson: recurse $\\phi_{nn}$, $\\phi_{nk}$, $P$ from $\\rho$; $\\phi_{nn}$ is the sample PACF.'),
      bi('Innovations：算 $u_t=x_t-x_t^{t-1}$、$v_t=\\operatorname{Var}(u_t)$，用 $\\operatorname{Cov}(x_{n+m},u_j)/v_j$ 组合预测。', 'Innovations: compute $u_t=x_t-x_t^{t-1}$, $v_t=\\operatorname{Var}(u_t)$ and combine with $\\operatorname{Cov}(x_{n+m},u_j)/v_j$.'),
      bi('完整历史 ARMA：未来冲击取 0，误差 $\\sum\\psi_jw$，$P=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$；截断预测按题目初始化（如 0），说明是近似。', 'Complete-history ARMA: future shocks set to 0, error $\\sum\\psi_jw$, $P=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$; truncated forecasts initialize as instructed (e.g. 0) and are approximate.'),
      bi('若问区间：$\\hat x\\pm1.96\\sqrt P$；若问条件期望：说明需要 i.i.d./高斯条件，BLP 一般只保证线性最优。', 'If intervals are asked: $\\hat x\\pm1.96\\sqrt P$; if conditional expectation is asked, state the i.i.d./Gaussian condition; BLP is generally only linear-optimal.')
    ],
    pitfalls: [
      bi('混淆完整历史与截断历史（初始化不同，MSPE 可能不同）。', 'Confusing complete and truncated history (different initialization, possibly different MSPE).'),
      bi('把一步 MSPE 写成 $\\gamma(0)$ 而不是 $\\sigma_w^2$。', 'Writing one-step MSPE as $\\gamma(0)$ instead of $\\sigma_w^2$.'),
      bi('多步 AR($p$) 忘记把已预测的未来值代回。', 'Forgetting to substitute predicted future values back in multi-step AR($p$) forecasts.')
    ]
  },
  {
    id: 'tpl5', number: 'E',
    title: bi('参数估计：MoM / ML / ULS / CLS', 'Parameter Estimation: MoM / ML / ULS / CLS'),
    kicker: 'Estimation',
    chapters: ['ch6'],
    match: bi('HW2 Q4–Q5；arma_worksheet；Tutorial10', 'HW2 Q4–Q5; arma_worksheet; Tutorial10'),
    when: bi('题目要求 Yule–Walker、MA(1) 矩方程、ARMA(1,1) 矩估计、精确/条件似然、ULS/CLS、渐近 CI。', 'Yule–Walker, MA(1) moment equation, ARMA(1,1) moment estimation, exact/conditional likelihood, ULS/CLS, asymptotic CI.'),
    steps: [
      bi('矩估计：写总体矩 $\\gamma(0),\\gamma(1),\\dots$；写样本矩 $\\hat\\gamma(h)/\\hat\\rho(h)$；令总体=样本。', 'MoM: write population moments $\\gamma(0),\\gamma(1),\\dots$; write sample moments $\\hat\\gamma(h)/\\hat\\rho(h)$; set population = sample.'),
      bi('AR($p$)：解 Yule–Walker $\\Gamma_p\\phi=\\gamma_p$；$\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$；样本 PACF 参考限 $\\pm1.96/\\sqrt n$。', 'AR($p$): solve Yule–Walker $\\Gamma_p\\phi=\\gamma_p$; $\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$; sample PACF limits $\\pm1.96/\\sqrt n$.'),
      bi('MA(1)：$r\\theta^2-\\theta+r=0$，判别式 $1-4r^2$；选可逆根 $|\\theta|<1$；无实根说明 MoM 失效。', 'MA(1): $r\\theta^2-\\theta+r=0$, discriminant $1-4r^2$; choose invertible root $|\\theta|<1$; no real root means MoM fails.'),
      bi('ARMA(1,1)：$\\phi=\\gamma(2)/\\gamma(1)$，代入 $\\rho(1)$ 解 $\\theta$ 的二次方程，选可逆根，再代回求 $\\sigma^2$。', 'ARMA(1,1): $\\phi=\\gamma(2)/\\gamma(1)$, substitute into $\\rho(1)$ and solve the quadratic for $\\theta$, choose invertible root, then back-substitute for $\\sigma^2$.'),
      bi('ML/LS：写条件分布 $x_t\\mid x_{1:t-1}\\sim N(x_t^{t-1},\\sigma_w^2r_t)$、$-2\\ell$、剖面 $J$；区分 exact ML/ULS/CLS 对初始观测的处理。', 'ML/LS: write the conditional distribution $x_t\\mid x_{1:t-1}\\sim N(x_t^{t-1},\\sigma_w^2r_t)$, $-2\\ell$, profile $J$; distinguish exact ML/ULS/CLS initial-observation treatment.'),
      bi('CI：$\\sqrt n(\\hat\\beta-\\beta)\\to N(0,\\sigma_w^2\\Gamma^{-1})$，$\\hat\\beta_j\\pm1.96\\sqrt{(\\sigma_w^2/n)(\\Gamma^{-1})_{jj}}$；注意近边界与过拟合。', 'CI: $\\sqrt n(\\hat\\beta-\\beta)\\to N(0,\\sigma_w^2\\Gamma^{-1})$, $\\hat\\beta_j\\pm1.96\\sqrt{(\\sigma_w^2/n)(\\Gamma^{-1})_{jj}}$; watch boundaries and overfitting.')
    ],
    pitfalls: [
      bi('CLS 与 exact ML 混淆：CLS 条件于初值，不含初始密度。', 'Confusing CLS and exact ML: CLS conditions on initial values and omits the initial density.'),
      bi('MA(1) 选错不可逆根。', 'Choosing the noninvertible root for MA(1).'),
      bi('ARMA(1,1) 矩方程代数化简出错；做完检查根与 $\\sigma^2>0$。', 'Algebra errors in the ARMA(1,1) moment equations; check roots and $\\sigma^2>0$.')
    ]
  },
  {
    id: 'tpl6', number: 'F',
    title: bi('ARIMA / SARIMA 预测与 MSPE', 'ARIMA / SARIMA Forecasting and MSPE'),
    kicker: 'ARIMA forecasting & seasonal models',
    chapters: ['ch7'],
    match: bi('HW2 Q6；Tutorial11 Q1；PPT 例 3.37/3.38/3.49', 'HW2 Q6; Tutorial11 Q1; PPT Examples 3.37/3.38/3.49'),
    when: bi('题目给水平序列方程或差分序列，要求识别阶数、预测 $x_{n+m}$、MSPE、区间、季节展开或单位根检验结论。', 'Given a level or differenced-series equation: identify orders, forecast $x_{n+m}$, compute MSPE/intervals, expand seasonal polynomials, or interpret unit-root tests.'),
    steps: [
      bi('识别阶数：展开多项式并因式分解，找 $(1-B)^d$ 与季节因子 $(1-B^s)^D$，读出 $p,d,q$ 与 $P,D,Q$；说明过差分风险。', 'Identify orders: expand and factor polynomials, find $(1-B)^d$ and seasonal $(1-B^s)^D$, read $p,d,q$ and $P,D,Q$; mention over-differencing risk.'),
      bi('写差分/均值：$\\delta$ 与 $\\mu$ 区分，$\\mu=\\delta/\\phi(1)$；随机游走带漂移均值变化 $\\delta$。', 'Write differencing/mean: distinguish $\\delta$ and $\\mu$, $\\mu=\\delta/\\phi(1)$; a random walk with drift has mean change $\\delta$.'),
      bi('先预测 $y_t=\\nabla^dx_t$ 的 ARMA（均值回复/MA/递推），再积分 $x_{n+m}^n=x_n+\\sum y_{n+j}^n$（$d=1$）；$d=2$ 用二重积分公式。', 'Forecast ARMA $y_t=\\nabla^dx_t$ (mean reversion/MA/recursion), then integrate $x_{n+m}^n=x_n+\\sum y_{n+j}^n$ ($d=1$); for $d=2$ use double integration.'),
      bi('MSPE：写 $\\psi(z)=\\theta/\\phi$；累积 $\\psi^{(d)}(z)=\\psi(z)/(1-z)^d$；$P=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(d)})^2$；$d=1$ 时 $\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$。', 'MSPE: write $\\psi(z)=\\theta/\\phi$; accumulate $\\psi^{(d)}(z)=\\psi(z)/(1-z)^d$; $P=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(d)})^2$; for $d=1$, $\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$.'),
      bi('季节：展开 $(1+\\theta B)(1+\\Theta B^s)$ 的交互滞后；季节 AR/MA ACF 只在季节倍数截尾/拖尾；季节差分 $\\nabla_s$。', 'Seasonal: expand interaction lags in $(1+\\theta B)(1+\\Theta B^s)$; seasonal AR/MA ACF cuts off/tails at seasonal multiples; seasonal difference $\\nabla_s$.'),
      bi('对数还原：中位数 $\\exp(z^n)$、均值 $\\exp(z^n+P/2)$、PI 对端点取指数；检验结论按 ADF/KPSS 方向写。', 'Log back-transformation: median $\\exp(z^n)$, mean $\\exp(z^n+P/2)$, exponentiate PI endpoints; report test conclusions in ADF/KPSS direction.')
    ],
    pitfalls: [
      bi('ARIMA 预测忘记积分回水平，或积分方向错。', 'Forgetting to integrate ARIMA forecasts back to levels, or integrating in the wrong direction.'),
      bi('MSPE 直接用差分 $\\psi$ 而没做累积 $\\psi^{(d)}$。', 'Using differenced $\\psi$ directly for MSPE without accumulating $\\psi^{(d)}$.'),
      bi('SARIMA 乘法展开漏掉 $s+1$ 交互滞后。', 'Missing the $s+1$ interaction lag in SARIMA multiplication.')
    ]
  },
  {
    id: 'tpl7', number: 'G',
    title: bi('ARCH / GARCH 条件 MLE 与预测', 'ARCH / GARCH Conditional MLE and Forecasting'),
    kicker: 'Volatility models',
    chapters: ['ch8'],
    match: bi('Tutorial11 Q2；PPT Slide8 例题；2025 Q4（参考）', 'Tutorial11 Q2; PPT Slide8 example; 2025 Q4 (reference)'),
    when: bi('题目给 ARCH/GARCH 或 ARMA–GARCH，要求解释波动聚集、推导无条件方差、写条件似然、算一步/两步预测与区间。', 'Given ARCH/GARCH or ARMA–GARCH: explain volatility clustering, derive unconditional variance, write conditional likelihood, and compute one/two-step forecasts and intervals.'),
    steps: [
      bi('写模型与约束：$r_t=\\sigma_t\\varepsilon_t$，$\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$（或题目指定 $w^2$）；$\\alpha_0,\\alpha_1,\\beta_1\\ge0$，$\\alpha_1+\\beta_1<1$。', 'Write model and constraints: $r_t=\\sigma_t\\varepsilon_t$, $\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$ (or $w^2$ as specified); $\\alpha_0,\\alpha_1,\\beta_1\\ge0$, $\\alpha_1+\\beta_1<1$.'),
      bi('性质：$E(r_t)=0$；$\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1-\\beta_1)$；$\\operatorname{Cov}(r_t,r_{t-k})=0$；$r_t^2$ 为 ARMA(1,1)，$\\rho_{r^2}(k)=\\alpha_1^k$（ARCH(1)）。', 'Properties: $E(r_t)=0$; $\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1-\\beta_1)$; $\\operatorname{Cov}(r_t,r_{t-k})=0$; $r_t^2$ is ARMA(1,1), $\\rho_{r^2}(k)=\\alpha_1^k$ (ARCH(1)).'),
      bi('条件似然：给定 $\\eta$ 递推 $w_t$、$\\sigma_t^2$，写 $\\ell(\\eta)=-\\frac12\\sum[\\log(2\\pi)+\\log\\sigma_t^2+w_t^2/\\sigma_t^2]$；说明约束、初始化与数值优化。', 'Conditional likelihood: given $\\eta$ recurse $w_t,\\sigma_t^2$; write $\\ell(\\eta)=-\\frac12\\sum[\\log(2\\pi)+\\log\\sigma_t^2+w_t^2/\\sigma_t^2]$; state constraints, initialization and numerical optimization.'),
      bi('预测：反推 $w_n$（$w_t=r_t-c-\\sum\\phi_ir_{t-i}-\\sum\\theta_jw_{t-j}$）；一步均值 $r_{n+1}^n$；两步 $E[w_{n+1}\\mid\\mathcal F_n]=0$ 后递推。', 'Forecast: recover $w_n$ ($w_t=r_t-c-\\sum\\phi_ir_{t-i}-\\sum\\theta_jw_{t-j}$); one-step mean $r_{n+1}^n$; for two-step use $E[w_{n+1}\\mid\\mathcal F_n]=0$ and recurse.'),
      bi('方差：$\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$；两步用 $E[w_{n+1}^2\\mid\\mathcal F_n]=\\sigma_{n+1}^{2,n}$。', 'Variance: $\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$; for two-step use $E[w_{n+1}^2\\mid\\mathcal F_n]=\\sigma_{n+1}^{2,n}$.'),
      bi('高斯 PI：$r_{n+1}^n\\pm1.96\\sigma_{n+1}^n$；指出 GARCH 主要影响方差/区间而不是零均值冲击下的点预测。', 'Gaussian PI: $r_{n+1}^n\\pm1.96\\sigma_{n+1}^n$; note GARCH mainly affects variance/intervals, not point forecasts under zero-mean shocks.')
    ],
    pitfalls: [
      bi('GARCH(1,1) 无条件方差分母漏掉 $\\beta_1$。', 'Omitting $\\beta_1$ from the GARCH(1,1) unconditional-variance denominator.'),
      bi('把条件方差 $\\sigma_t^2$ 与无条件方差混淆。', 'Confusing conditional variance $\\sigma_t^2$ with unconditional variance.'),
      bi('两步预测漏掉 $\\phi\\theta w_n$ 项或忘记未来 $w$ 条件均值为 0。', 'Dropping $\\phi\\theta w_n$ in two-step forecasts or forgetting that future $w$ has conditional mean 0.')
    ]
  }
];

export const QUIZ_CARDS = [
  { id: 'q1', chapterId: 'ch1',
    prompt: bi('季节周期 $m$ 如何由采样间隔决定？给出月度、季度、日度周季、小时日季四个例子。', 'How is the seasonal period $m$ determined by the sampling interval? Give examples for monthly, quarterly, daily/weekly, and hourly/daily data.'),
    answer: bi('$m$ 是一个完整季节循环中的观测个数：季度年季 $m=4$；月度年季 $m=12$；日度周季 $m=7$；小时日季 $m=24$。', '$m$ is the number of observations in one complete seasonal cycle: quarterly/annual $m=4$; monthly/annual $m=12$; daily/weekly $m=7$; hourly/daily $m=24$.') },
  { id: 'q2', chapterId: 'ch1',
    prompt: bi('季节性（seasonality）与周期（cycles）的区别是什么？', 'What is the difference between seasonality and cycles?'),
    answer: bi('季节性按已知固定日历频率重复；周期是非固定频率的起伏（如商业周期），别把两者混为一谈。', 'Seasonality repeats at a known fixed calendar frequency; cycles rise and fall at non-fixed frequency (e.g. business cycles). Do not mix them up.') },

  { id: 'q3', chapterId: 'ch2',
    prompt: bi('写出弱平稳的三个条件，以及样本 ACF 的 95% 逐点参考线。', 'State the three conditions for weak stationarity and the pointwise 95% sample-ACF reference limits.'),
    answer: bi('$E(x_t)=\\mu$ 常数；$\\gamma(s,t)=\\gamma(s-t)$ 只依赖滞后；$\\gamma(0)<\\infty$。参考线约 $\\pm1.96/\\sqrt n$（常用 $\\pm2/\\sqrt n$）。', '$E(x_t)=\\mu$ constant; $\\gamma(s,t)=\\gamma(s-t)$ depends only on lag; $\\gamma(0)<\\infty$. Limits about $\\pm1.96/\\sqrt n$ (often $\\pm2/\\sqrt n$).') },
  { id: 'q4', chapterId: 'ch2',
    prompt: bi('随机游走 $x_t=x_{t-1}+w_t$ 的均值、方差与协方差是什么？平稳吗？', 'For a random walk $x_t=x_{t-1}+w_t$, what are its mean, variance and covariance? Is it stationary?'),
    answer: bi('$E(x_t)=x_0$；$\\operatorname{Var}(x_t)=t\\sigma_w^2$；$\\operatorname{Cov}(x_s,x_t)=\\min(s,t)\\sigma_w^2$；不平稳，差分后 $\\nabla x_t=w_t$ 平稳。', '$E(x_t)=x_0$; $\\operatorname{Var}(x_t)=t\\sigma_w^2$; $\\operatorname{Cov}(x_s,x_t)=\\min(s,t)\\sigma_w^2$; nonstationary, but $\\nabla x_t=w_t$ is stationary.') },
  { id: 'q5', chapterId: 'ch2',
    prompt: bi('Ljung–Box 检验的原假设、统计量与拟合 ARMA($p,q$) 后的自由度？', 'What are the null hypothesis, statistic and fitted-ARMA($p,q$) degrees of freedom of the Ljung–Box test?'),
    answer: bi('$H_0:\\rho(1)=\\cdots=\\rho(H)=0$；$Q=n(n+2)\\sum\\hat\\rho(h)^2/(n-h)$；拟合 ARMA($p,q$) 后近似 $\\chi^2_{H-p-q}$（$H>p+q$）。', '$H_0:\\rho(1)=\\cdots=\\rho(H)=0$; $Q=n(n+2)\\sum\\hat\\rho(h)^2/(n-h)$; after fitting ARMA($p,q$), approximately $\\chi^2_{H-p-q}$ ($H>p+q$).') },

  { id: 'q6', chapterId: 'ch3',
    prompt: bi('月度数据含趋势与年度季节，用线性回归建模时应有多少个季节哑变量？为什么？', 'For monthly data with trend and annual seasonality, how many seasonal dummies should a linear regression include? Why?'),
    answer: bi('11 个（$s=12$ 个季节 + 截距时用 $s-1$ 个），避免虚拟变量陷阱；截距对应参考月。', '11 ($s=12$ seasons + intercept requires $s-1$ dummies) to avoid the dummy-variable trap; the intercept corresponds to the reference month.') },
  { id: 'q7', chapterId: 'ch3',
    prompt: bi('确定性趋势与随机趋势分别应如何处理？', 'How should deterministic and stochastic trends be handled respectively?'),
    answer: bi('确定性趋势：估计并减去趋势函数（去趋势）；随机趋势：差分（如 $\\nabla x_t$）。关键看冲击是否持续影响未来趋势。', 'Deterministic: estimate and subtract the trend function (detrending); stochastic: difference (e.g. $\\nabla x_t$). The key is whether shocks persistently affect the future trend.') },

  { id: 'q8', chapterId: 'ch4',
    prompt: bi('写出 ARMA($p,q$) 的因果条件与可逆条件（根的位置）。', 'State the causality and invertibility conditions (root locations) for ARMA($p,q$).'),
    answer: bi('因果：$\\phi(z)=0$ 的根全在单位圆外 $|z|>1$；可逆：$\\theta(z)=0$ 的根全在单位圆外 $|z|>1$。', 'Causal: all roots of $\\phi(z)=0$ lie outside the unit circle, $|z|>1$; invertible: all roots of $\\theta(z)=0$ satisfy $|z|>1$.') },
  { id: 'q9', chapterId: 'ch4',
    prompt: bi('ARMA(1,1) $x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$ 的 $\\gamma(0)$、$\\gamma(1)$ 与 $\\rho(1)$ 公式？', 'Give $\\gamma(0)$, $\\gamma(1)$ and $\\rho(1)$ for ARMA(1,1) $x_t=\\phi x_{t-1}+w_t+\\theta w_{t-1}$.'),
    answer: bi('$\\gamma(0)=\\frac{1+2\\phi\\theta+\\theta^2}{1-\\phi^2}\\sigma_w^2$；$\\gamma(1)=\\phi\\gamma(0)+\\theta\\sigma_w^2$；$\\rho(1)=\\frac{(\\phi+\\theta)(1+\\phi\\theta)}{1+2\\phi\\theta+\\theta^2}$。', '$\\gamma(0)=\\frac{1+2\\phi\\theta+\\theta^2}{1-\\phi^2}\\sigma_w^2$; $\\gamma(1)=\\phi\\gamma(0)+\\theta\\sigma_w^2$; $\\rho(1)=\\frac{(\\phi+\\theta)(1+\\phi\\theta)}{1+2\\phi\\theta+\\theta^2}$.') },
  { id: 'q10', chapterId: 'ch4',
    prompt: bi('为什么 ARMA 计算 ACF 时初始滞后 $h\\le q$ 不能直接套齐次递推？', 'Why can’t the homogeneous recursion be used directly for initial lags $h\\le q$ when computing ARMA ACF?'),
    answer: bi('因为 $h\\le q$ 时 $E[w_{t-j}x_{t-h}]$ 可能非零，产生 $\\theta\\sigma_w^2$ 交叉项；需先联立 $\\gamma(0)$、$\\gamma(1)$ 等初始方程，$h>q$ 后才用齐次递推。', 'For $h\\le q$, $E[w_{t-j}x_{t-h}]$ can be nonzero, producing $\\theta\\sigma_w^2$ cross terms; first solve initial equations such as $\\gamma(0),\\gamma(1)$, and only use homogeneous recursion for $h>q$.') },
  { id: 'q11', chapterId: 'ch4',
    prompt: bi('ACF/PACF 对 AR($p$)、MA($q$)、ARMA($p,q$) 的识别规则？', 'What are the ACF/PACF identification rules for AR($p$), MA($q$) and ARMA($p,q$)?'),
    answer: bi('AR($p$)：ACF 拖尾，PACF 在 $p$ 后截尾；MA($q$)：ACF 在 $q$ 后截尾，PACF 拖尾；ARMA：二者均拖尾。', 'AR($p$): ACF tails off, PACF cuts off after $p$; MA($q$): ACF cuts off after $q$, PACF tails off; ARMA: both tail off.') },

  { id: 'q12', chapterId: 'ch5',
    prompt: bi('有限历史 BLP 的矩阵方程与 MSPE 公式？', 'Give the matrix equation and MSPE formula for the finite-history BLP.'),
    answer: bi('中心化后 $\\Gamma a=c$，$x_{n+m}^n=a^\\top x$，$P_{n+m}^n=\\gamma(0)-c^\\top\\Gamma^{-1}c$；其中 $\\Gamma=\\operatorname{Cov}(x,x)$，$c=\\operatorname{Cov}(x,x_{n+m})$。', 'Centered, $\\Gamma a=c$, $x_{n+m}^n=a^\\top x$, $P_{n+m}^n=\\gamma(0)-c^\\top\\Gamma^{-1}c$, where $\\Gamma=\\operatorname{Cov}(x,x)$, $c=\\operatorname{Cov}(x,x_{n+m})$.') },
  { id: 'q13', chapterId: 'ch5',
    prompt: bi('完整历史下 ARMA 的 $m$ 步预测误差与 MSPE 是什么？', 'What are the $m$-step forecast error and MSPE for ARMA with complete history?'),
    answer: bi('误差 $\\sum_{j=0}^{m-1}\\psi_jw_{n+m-j}$；$P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$；一步 MSPE $=\\sigma_w^2$。', 'Error $\\sum_{j=0}^{m-1}\\psi_jw_{n+m-j}$; $P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}\\psi_j^2$; one-step MSPE $=\\sigma_w^2$.') },
  { id: 'q14', chapterId: 'ch5',
    prompt: bi('Durbin–Levinson 递推中最后一个系数 $\\phi_{nn}$ 对应什么？方差如何更新？', 'In Durbin–Levinson recursion, what does the last coefficient $\\phi_{nn}$ represent? How is the variance updated?'),
    answer: bi('$\\phi_{nn}$ 是 lag $n$ 的样本 PACF；$P_{n+1}^n=P_n^{n-1}(1-\\phi_{nn}^2)$，$P_1^0=\\gamma(0)$。', '$\\phi_{nn}$ is the lag-$n$ sample PACF; $P_{n+1}^n=P_n^{n-1}(1-\\phi_{nn}^2)$, $P_1^0=\\gamma(0)$.') },
  { id: 'q15', chapterId: 'ch5',
    prompt: bi('完整历史预测与截断预测的区别？', 'What is the difference between complete-history and truncated-history forecasts?'),
    answer: bi('完整历史利用无限过去，未来冲击取 0，误差只含未来冲击；截断预测按题目初始化（如 0）不可得过去，逐步反推冲击再前推，是一般近似，不一定等于有限历史精确 BLP。', 'Complete history uses infinite past, sets future shocks to 0, and the error contains only future shocks; truncated forecasts initialize unavailable past as instructed (e.g. 0), recover shocks and forecast forward — an approximation, not necessarily the exact finite-history BLP.') },

  { id: 'q16', chapterId: 'ch6',
    prompt: bi('AR($p$) 的 Yule–Walker 方程与样本估计量？', 'State the AR($p$) Yule–Walker equations and sample estimators.'),
    answer: bi('$\\Gamma_p\\phi=\\gamma_p$，$\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$；样本 $\\hat\\phi=\\hat\\Gamma_p^{-1}\\hat\\gamma_p$，$\\hat\\sigma_w^2=\\hat\\gamma(0)-\\hat\\phi^\\top\\hat\\gamma_p$。', '$\\Gamma_p\\phi=\\gamma_p$, $\\sigma_w^2=\\gamma(0)-\\phi^\\top\\gamma_p$; sample $\\hat\\phi=\\hat\\Gamma_p^{-1}\\hat\\gamma_p$, $\\hat\\sigma_w^2=\\hat\\gamma(0)-\\hat\\phi^\\top\\hat\\gamma_p$.') },
  { id: 'q17', chapterId: 'ch6',
    prompt: bi('MA(1) 矩估计方程、判别式与可逆根选择？', 'Give the MA(1) moment equation, discriminant and invertible-root choice.'),
    answer: bi('$\\rho(1)=r=\\theta/(1+\\theta^2)$ ⇒ $r\\theta^2-\\theta+r=0$，判别式 $1-4r^2$；$0<r<1/2$ 取 $\\theta=[1-\\sqrt{1-4r^2}]/(2r)$（$|\\theta|<1$）；$|r|>1/2$ 无解。', '$\\rho(1)=r=\\theta/(1+\\theta^2)$ ⇒ $r\\theta^2-\\theta+r=0$, discriminant $1-4r^2$; for $0<r<1/2$ take $\\theta=[1-\\sqrt{1-4r^2}]/(2r)$ ($|\\theta|<1$); $|r|>1/2$ has no real root.') },
  { id: 'q18', chapterId: 'ch6',
    prompt: bi('Exact ML、ULS、CLS 对初始观测的处理差异？', 'How do Exact ML, ULS and CLS treat initial observations differently?'),
    answer: bi('Exact ML 保留初始加权项和归一化因子（完整初始密度）；ULS 保留加权平方项但省略 $\\sum\\log r_t$；CLS 条件于初值、令初始残差 0，完全省略初始分布；AR($p$) CLS 是 OLS。', 'Exact ML keeps the initial weighted term and normalization factor (full initial density); ULS keeps the weighted squared term but omits $\\sum\\log r_t$; CLS conditions on initial values and sets initial residuals to 0, omitting the initial distribution; AR($p$) CLS is OLS.') },

  { id: 'q19', chapterId: 'ch7',
    prompt: bi('ARIMA($p,d,q$) 的定义与算子形式？$d=1$ 如何积分回水平？', 'Give the ARIMA($p,d,q$) definition and operator form. How do you integrate back to levels for $d=1$?'),
    answer: bi('$y_t=\\nabla^dx_t=(1-B)^dx_t$ 为 ARMA($p,q$)；$\\phi(B)(1-B)^dx_t=\\theta(B)w_t$。$d=1$：$x_{n+m}^n=x_n+\\sum_{j=1}^my_{n+j}^n$。', '$y_t=\\nabla^dx_t=(1-B)^dx_t$ is ARMA($p,q$); $\\phi(B)(1-B)^dx_t=\\theta(B)w_t$. For $d=1$: $x_{n+m}^n=x_n+\\sum_{j=1}^my_{n+j}^n$.') },
  { id: 'q20', chapterId: 'ch7',
    prompt: bi('ADF 与 KPSS 的原假设及 $p<0.05$ 时是否需要差分？', 'What are the null hypotheses of ADF and KPSS, and what does $p<0.05$ imply about differencing?'),
    answer: bi('ADF $H_0$ 单位根；$p<0.05$ 拒绝 → 无需差分（控制欠差分错误）。KPSS $H_0$ 平稳；$p<0.05$ 拒绝 → 需要差分（控制过差分错误）。', 'ADF $H_0$: unit root; reject at $p<0.05$ → no differencing needed (controls under-differencing error). KPSS $H_0$: stationary; reject at $p<0.05$ → differencing needed (controls over-differencing error).') },
  { id: 'q21', chapterId: 'ch7',
    prompt: bi('ARIMA(1,1,0) 类预测：如何由 $\\psi$ 求 $d=1$ 的 MSPE？', 'For an ARIMA(1,1,0)-type forecast, how do you compute the $d=1$ MSPE from $\\psi$?'),
    answer: bi('$\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$；$P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(1)})^2$。', '$\\psi_j^{(1)}=\\sum_{k=0}^j\\psi_k$; $P_{n+m}^n=\\sigma_w^2\\sum_{j=0}^{m-1}(\\psi_j^{(1)})^2$.') },
  { id: 'q22', chapterId: 'ch7',
    prompt: bi('写出乘法 SARIMA 模型，并说明季节 AR(1) 的 ACF。', 'Write the multiplicative SARIMA model and describe the ACF of seasonal AR(1).'),
    answer: bi('$\\phi(B)\\Phi_P(B^s)(1-B)^d(1-B^s)^Dx_t=\\delta+\\theta(B)\\Theta_Q(B^s)w_t$；季节 AR(1)：$\\rho(ks)=\\Phi^k$，其他正滞后为 0。', '$\\phi(B)\\Phi_P(B^s)(1-B)^d(1-B^s)^Dx_t=\\delta+\\theta(B)\\Theta_Q(B^s)w_t$; seasonal AR(1): $\\rho(ks)=\\Phi^k$, other positive lags 0.') },

  { id: 'q23', chapterId: 'ch8',
    prompt: bi('ARCH(1) 的无条件均值、方差、协方差与平方收益表示？', 'Give the unconditional mean, variance, covariance and squared-return representation of ARCH(1).'),
    answer: bi('$E(r_t)=0$；$\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1)$（$\\alpha_1<1$）；$\\operatorname{Cov}(r_t,r_{t-k})=0$；$r_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+v_t$，$\\rho_{r^2}(k)=\\alpha_1^k$；$\\operatorname{Var}(r_t^2)$ 存在需 $3\\alpha_1^2<1$。', '$E(r_t)=0$; $\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1)$ ($\\alpha_1<1$); $\\operatorname{Cov}(r_t,r_{t-k})=0$; $r_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+v_t$, $\\rho_{r^2}(k)=\\alpha_1^k$; $\\operatorname{Var}(r_t^2)<\\infty$ requires $3\\alpha_1^2<1$.') },
  { id: 'q24', chapterId: 'ch8',
    prompt: bi('GARCH(1,1) 模型、平稳条件与无条件方差？', 'Give the GARCH(1,1) model, stationarity condition and unconditional variance.'),
    answer: bi('$\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$；$\\alpha_1+\\beta_1<1$；$\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1-\\beta_1)$；$r_t^2$ 为 ARMA(1,1)。', '$\\sigma_t^2=\\alpha_0+\\alpha_1r_{t-1}^2+\\beta_1\\sigma_{t-1}^2$; $\\alpha_1+\\beta_1<1$; $\\operatorname{Var}(r_t)=\\alpha_0/(1-\\alpha_1-\\beta_1)$; $r_t^2$ is ARMA(1,1).') },
  { id: 'q25', chapterId: 'ch8',
    prompt: bi('ARMA–GARCH 一步预测的均值与方差递推？', 'Give the mean and variance recursions for ARMA–GARCH one-step forecasts.'),
    answer: bi('先在时刻 $n$ 反推 $w_n$；$r_{n+1}^n=c+\\sum\\phi_ir_{n+1-i}^n+\\sum\\theta_jw_{n+1-j}^n$；$\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$；PI $=\\hat r\\pm1.96\\sigma$。', 'Recover $w_n$ at time $n$; $r_{n+1}^n=c+\\sum\\phi_ir_{n+1-i}^n+\\sum\\theta_jw_{n+1-j}^n$; $\\sigma_{n+1}^{2,n}=\\alpha_0+\\sum\\alpha_i(w_{n+1-i}^n)^2+\\sum\\beta_j\\sigma_{n+1-j}^{2,n}$; PI $=\\hat r\\pm1.96\\sigma$.') }
];
