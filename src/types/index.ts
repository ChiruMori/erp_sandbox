// 用户相关类型定义
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'manager' | 'teacher';
  avatar?: string;
  language: 'zh' | 'en';
  timezone: string;
  autoEmailNotify: boolean;
  teamId?: string;
  marketId?: string;
}

// 团队相关类型定义
export interface Team {
  id: string;
  name: string;
  slogan?: string;
  description?: string;
  marketId: string;
  memberCount: number;
  maxMembers: number;
  managerId: string;
  members: TeamMember[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'manager';
  joinTime: string;
  decisionStatus: 'submitted' | 'pending';
}

// 决策相关类型定义
export interface Decision {
  id: string;
  roundId: string;
  userId: string;
  teamId: string;
  type: 'personal' | 'team';
  status: 'draft' | 'saved' | 'submitted';
  data: DecisionData;
  createdAt: string;
  updatedAt: string;
}

export interface DecisionData {
  demand: DemandDecision;
  production: ProductionDecision;
  finance: FinanceDecision;
  hr?: HRDecision;
  rd?: RDDecision;
  marketing?: MarketingDecision;
  logistics?: LogisticsDecision;
  tax?: TaxDecision;
}

// 人力资源决策
export interface HRDecision {
  lastRoundEmployees: number; // 上回合员工规模（人）
  currentRoundEmployees: number; // 本回合员工规模（人）
  monthlyWage: number; // 月薪（USD/人/月）
  trainingBudget: number; // 培训预算（千USD）
}

// 研发决策
export interface RDDecision {
  internalRD: InternalRDPlan[];
  externalAcquisition: ExternalAcquisitionPlan[];
}

export interface InternalRDPlan {
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  manDaysInvest: number; // 投入人工日数
  cost: number; // 研发成本（千USD）
  progress: number; // 研发进度（%）
}

export interface ExternalAcquisitionPlan {
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  features: string[];
  quantity: number; // 引进数量
  cost: number; // 引进成本（千USD）
}

// 营销决策
export interface MarketingDecision {
  productFeatures: ProductFeature[];
  pricing: PricingStrategy[];
  advertising: AdvertisingStrategy[];
  marketingFocus: MarketingFocus[];
}

export interface ProductFeature {
  region: 'US' | 'EU' | 'ASIA';
  product: string;
  featureCount: number; // 功能数量（1-10项）
  cost: number;
}

export interface PricingStrategy {
  region: 'US' | 'EU' | 'ASIA';
  product: string;
  price: number; // 售价（当地货币）
  marketAvgComparison: number; // 与市场平均价对比（%）
}

export interface AdvertisingStrategy {
  region: 'US' | 'EU' | 'ASIA';
  product: string;
  expense: number; // 广告费用（千USD）
  percentage: number; // 占预估销售额百分比
}

export interface MarketingFocus {
  region: 'US' | 'EU' | 'ASIA';
  product: string;
  strategy: 'balanced' | 'low_price' | 'more_features' | 'expand_users' | 'brand';
}

// 物流决策
export interface LogisticsDecision {
  productionRegionCombos: ProductionRegionCombo[];
  targetMarketPriorities: MarketPriority[];
  exports: ExportPlan[];
}

export interface ProductionRegionCombo {
  region: 'US' | 'EU' | 'ASIA';
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
}

export interface MarketPriority {
  region: 'US' | 'EU' | 'ASIA';
  priority: number; // 优先级排序 1-3
}

export interface ExportPlan {
  fromRegion: 'US' | 'EU' | 'ASIA';
  toRegion: 'US' | 'EU' | 'ASIA';
  quantity: number; // 出口数量（千件）
  transportCost: number; // 运输成本
  tariff: number; // 关税
  totalCost: number; // 总成本
}

// 税收决策
export interface TaxDecision {
  transferPricingMultiplier: number; // 转移定价乘数（1.0-2.0）
  rdCostAllocation: RDCostAllocation[];
}

export interface RDCostAllocation {
  region: 'US' | 'EU' | 'ASIA';
  percentage: number; // 研发成本分摊比例（%）
}

// 需求决策
export interface DemandDecision {
  lastRoundTotalDemand: number; // 上回合总需求（千件）
  marketGrowthRate: number; // 本回合预估市场增长（%）
  marketShares: MarketShare[]; // 各区域各技术市场份额
}

export interface MarketShare {
  region: 'US' | 'EU' | 'ASIA';
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  share: number; // 份额百分比
  networkCoverage: number; // 技术网络覆盖率
}

// 生产决策
export interface ProductionDecision {
  productionPlans: ProductionPlan[];
  factoryInvestments: FactoryInvestment[];
  inventoryPlans: InventoryPlan[];
  outsourcing: OutsourcingPlan[];
}

export interface ProductionPlan {
  region: 'US' | 'EU' | 'ASIA';
  lineId: string;
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  capacity: number; // 产能分配（千件）
}

export interface FactoryInvestment {
  region: 'US' | 'EU' | 'ASIA';
  action: 'build' | 'sell';
  quantity: number;
  cost: number;
}

export interface InventoryPlan {
  plannedEndInventory: number; // 本回合计划期末库存（千件）
  inventoryCost: number;
}

export interface OutsourcingPlan {
  quantity: number; // 外包产能（千件）
  cost: number;
}

// 财务决策
export interface FinanceDecision {
  longTermDebt: DebtDecision;
  equity: EquityDecision;
  dividend: DividendDecision;
  internationalFunds: FundTransfer[];
}

export interface DebtDecision {
  changeAmount: number; // 增加/减少金额（千USD）
  interestRate: number;
}

export interface EquityDecision {
  issueShares: number; // 发行数量（千股）
  buybackShares: number; // 回购数量（千股）
  issuePrice: number;
  buybackPrice: number;
}

export interface DividendDecision {
  dividendPerShare: number; // 每股股息（USD）
}

export interface FundTransfer {
  fromRegion: 'US' | 'EU' | 'ASIA';
  toRegion: 'US' | 'EU' | 'ASIA';
  amount: number; // 转移金额（千USD）
}

// 回合相关类型定义
export interface Round {
  id: string;
  name: string;
  type: 'practice' | 'actual';
  deadline: string;
  status: 'not-started' | 'in-progress' | 'ended';
  canModify: boolean;
}

// 结果相关类型定义
export interface Result {
  id: string;
  roundId: string;
  teamId: string;
  incomeStatement: IncomeStatement;
  balanceSheet: BalanceSheet;
  productionReport: ProductionReport;
  marketReport: MarketReport;
  keyMetrics: KeyMetrics;
  generatedAt: string;
}

export interface IncomeStatement {
  revenue: number;
  variableCosts: number;
  functionalCosts: number;
  advertisingExpenses: number;
  depreciation: number;
  interestExpense: number;
  pretaxProfit: number;
  incomeTax: number;
  netProfit: number;
  regions: RegionalIncomeStatement[];
}

export interface RegionalIncomeStatement {
  region: 'US' | 'EU' | 'ASIA';
  revenue: number;
  costs: number;
  profit: number;
}

export interface BalanceSheet {
  fixedAssets: number;
  accountsReceivable: number;
  cashAndEquivalents: number;
  totalAssets: number;
  shareholdersEquity: number;
  longTermDebt: number;
  shortTermDebt: number;
  accountsPayable: number;
  totalLiabilities: number;
}

export interface ProductionReport {
  productions: TechnologyProduction[];
  outsourcing: OutsourcingReport[];
  inventoryChanges: InventoryChange[];
}

export interface TechnologyProduction {
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  quantity: number;
  unitCost: number;
}

export interface OutsourcingReport {
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  quantity: number;
  cost: number;
}

export interface InventoryChange {
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  beginInventory: number;
  endInventory: number;
  change: number;
}

export interface MarketReport {
  marketShares: MarketShareResult[];
  sales: SalesResult[];
  advertising: AdvertisingResult[];
  topCompetitors: CompetitorResult[];
}

export interface MarketShareResult {
  region: 'US' | 'EU' | 'ASIA';
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  marketShare: number;
  salesVolume: number;
  price: number;
}

export interface SalesResult {
  region: 'US' | 'EU' | 'ASIA';
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  volume: number;
  revenue: number;
}

export interface AdvertisingResult {
  region: 'US' | 'EU' | 'ASIA';
  technology: 'ICE' | 'HYBRID' | 'ELECTRIC' | 'HYDROGEN';
  expense: number;
}

export interface CompetitorResult {
  teamName: string;
  marketShare: number;
  revenue: number;
}

export interface KeyMetrics {
  cumulativeShareholderReturn: number; // 累计股东回报率
  ros: number; // 销售利润率
  equityRatio: number; // 权益比率
  netDebtToEquity: number; // 净债务与股东权益之比
  roce: number; // 已动用资本回报率
  roe: number; // 股东权益回报率
  eps: number; // 每股盈利
  dividendYield: number; // 股息收益
  pe: number; // 市盈率
}

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  code: number;
}

// 分页响应类型
export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

// 活动记录
export interface Activity {
  id: string;
  type: 'decision_save' | 'decision_submit' | 'team_join' | 'team_leave';
  operator: string;
  operatorId: string;
  content: string;
  timestamp: string;
  status: 'success' | 'failed';
  roundId?: string;
}

// 任务
export interface Task {
  id: string;
  name: string;
  description: string;
  deadline: string;
  status: 'pending' | 'completed' | 'overdue';
  type: 'quiz' | 'evaluation' | 'report';
  url?: string;
}

// 消息
export interface Message {
  id: string;
  forumType: 'team' | 'market' | 'course';
  title: string;
  author: string;
  authorId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
  replies?: MessageReply[];
}

export interface MessageReply {
  id: string;
  author: string;
  authorId: string;
  content: string;
  createdAt: string;
  mentionUsers?: string[];
}

// 通知
export interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: string;
  url?: string;
}