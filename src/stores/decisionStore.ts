import { create } from 'zustand';
import type { Decision, Round, DecisionData } from '../types';

interface DecisionState {
  currentRound: Round | null;
  rounds: Round[];
  personalDecision: Decision | null;
  teamDecision: Decision | null;
  teammateDecisions: Decision[];
  operationLogs: OperationLog[];
  isLoading: boolean;
  
  // Actions
  fetchRounds: () => Promise<void>;
  setCurrentRound: (roundId: string) => void;
  fetchDecisions: (roundId: string) => Promise<void>;
  savePersonalDecision: (data: Partial<DecisionData>) => Promise<void>;
  copyPersonalToTeam: () => Promise<void>;
  importDecision: (sourceDecisionId: string) => Promise<void>;
  submitTeamDecision: () => Promise<void>;
  updateDecisionData: (data: Partial<DecisionData>) => void;
}

interface OperationLog {
  id: string;
  timestamp: string;
  operator: string;
  operatorId: string;
  type: 'copy_personal_to_team' | 'import_decision' | 'submit_team_decision';
  content: string;
  backupLink?: string;
}

export const useDecisionStore = create<DecisionState>((set, get) => ({
  currentRound: null,
  rounds: [],
  personalDecision: null,
  teamDecision: null,
  teammateDecisions: [],
  operationLogs: [],
  isLoading: false,

  fetchRounds: async () => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockFetchRounds();
      set({ 
        rounds: response.data,
        currentRound: response.data.find(r => r.status === 'in-progress') || response.data[0] || null,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  setCurrentRound: (roundId: string) => {
    const { rounds } = get();
    const round = rounds.find(r => r.id === roundId);
    if (round) {
      set({ currentRound: round });
      get().fetchDecisions(roundId);
    }
  },

  fetchDecisions: async (roundId: string) => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockFetchDecisions(roundId);
      set({ 
        personalDecision: response.data.personalDecision,
        teamDecision: response.data.teamDecision,
        teammateDecisions: response.data.teammateDecisions,
        operationLogs: response.data.operationLogs,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  savePersonalDecision: async (data: Partial<DecisionData>) => {
    const { personalDecision, currentRound } = get();
    if (!currentRound) throw new Error('当前回合未选择');

    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const updatedData = {
        ...personalDecision?.data,
        ...data
      } as DecisionData;
      
      const response = await mockSavePersonalDecision(currentRound.id, updatedData);
      
      set({ 
        personalDecision: response.data,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  copyPersonalToTeam: async () => {
    const { personalDecision, currentRound } = get();
    if (!personalDecision || !currentRound) {
      throw new Error('个人决策或当前回合不存在');
    }

    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockCopyPersonalToTeam(currentRound.id, personalDecision.data);
      
      set({ 
        teamDecision: response.data.teamDecision,
        operationLogs: [...get().operationLogs, response.data.operationLog],
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  importDecision: async (sourceDecisionId: string) => {
    const { currentRound } = get();
    if (!currentRound) throw new Error('当前回合未选择');

    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockImportDecision(currentRound.id, sourceDecisionId);
      
      set({ 
        personalDecision: response.data.personalDecision,
        operationLogs: [...get().operationLogs, response.data.operationLog],
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  submitTeamDecision: async () => {
    const { teamDecision, currentRound } = get();
    if (!teamDecision || !currentRound) {
      throw new Error('团队决策或当前回合不存在');
    }

    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockSubmitTeamDecision(currentRound.id);
      
      set({ 
        teamDecision: response.data.teamDecision,
        operationLogs: [...get().operationLogs, response.data.operationLog],
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateDecisionData: (data: Partial<DecisionData>) => {
    const { personalDecision } = get();
    if (personalDecision) {
      set({
        personalDecision: {
          ...personalDecision,
          data: {
            ...personalDecision.data,
            ...data
          },
          status: 'draft'
        }
      });
    }
  }
}));

// Mock API functions
async function mockFetchRounds() {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    success: true,
    data: [
      {
        id: 'practice-1',
        name: '练习回合 1',
        type: 'practice' as const,
        deadline: '2025-11-15T23:59:00Z',
        status: 'ended' as const,
        canModify: false
      },
      {
        id: 'practice-2',
        name: '练习回合 2',
        type: 'practice' as const,
        deadline: '2025-11-20T23:59:00Z',
        status: 'ended' as const,
        canModify: false
      },
      {
        id: 'round-1',
        name: '回合 1',
        type: 'actual' as const,
        deadline: '2025-11-25T23:59:00Z',
        status: 'in-progress' as const,
        canModify: true
      },
      {
        id: 'round-2',
        name: '回合 2',
        type: 'actual' as const,
        deadline: '2025-12-02T23:59:00Z',
        status: 'not-started' as const,
        canModify: false
      }
    ]
  };
}

async function mockFetchDecisions(roundId: string) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockDecisionData: DecisionData = {
    demand: {
      lastRoundTotalDemand: 1000,
      marketGrowthRate: 5.5,
      marketShares: [
        {
          region: 'US',
          technology: 'ICE',
          share: 40,
          networkCoverage: 85
        },
        {
          region: 'US',
          technology: 'HYBRID',
          share: 35,
          networkCoverage: 70
        },
        {
          region: 'US',
          technology: 'ELECTRIC',
          share: 25,
          networkCoverage: 60
        }
      ]
    },
    production: {
      productionPlans: [
        {
          region: 'US',
          lineId: 'line-1',
          technology: 'ICE',
          capacity: 200
        }
      ],
      factoryInvestments: [],
      inventoryPlans: [
        {
          plannedEndInventory: 50,
          inventoryCost: 25000
        }
      ],
      outsourcing: [
        {
          quantity: 100,
          cost: 15000
        }
      ]
    },
    finance: {
      longTermDebt: {
        changeAmount: 0,
        interestRate: 5.5
      },
      equity: {
        issueShares: 0,
        buybackShares: 0,
        issuePrice: 15.5,
        buybackPrice: 15.8
      },
      dividend: {
        dividendPerShare: 1.2
      },
      internationalFunds: []
    }
  };

  return {
    success: true,
    data: {
      personalDecision: {
        id: `personal-${roundId}`,
        roundId,
        userId: 'user-1',
        teamId: 'team-1',
        type: 'personal' as const,
        status: 'saved' as const,
        data: mockDecisionData,
        createdAt: '2025-11-07T10:00:00Z',
        updatedAt: '2025-11-07T14:30:00Z'
      },
      teamDecision: {
        id: `team-${roundId}`,
        roundId,
        userId: 'manager-1',
        teamId: 'team-1',
        type: 'team' as const,
        status: 'saved' as const,
        data: mockDecisionData,
        createdAt: '2025-11-07T09:00:00Z',
        updatedAt: '2025-11-07T15:00:00Z'
      },
      teammateDecisions: [
        {
          id: `teammate-1-${roundId}`,
          roundId,
          userId: 'user-2',
          teamId: 'team-1',
          type: 'personal' as const,
          status: 'submitted' as const,
          data: mockDecisionData,
          createdAt: '2025-11-07T11:00:00Z',
          updatedAt: '2025-11-07T16:00:00Z'
        }
      ],
      operationLogs: [
        {
          id: 'log-1',
          timestamp: '2025-11-07T14:30:00Z',
          operator: '浓墨',
          operatorId: 'user-1',
          type: 'copy_personal_to_team' as const,
          content: '复制个人决策到团队决策区',
          backupLink: '/api/backup/team-decision-backup-1'
        }
      ]
    }
  };
}

async function mockSavePersonalDecision(roundId: string, data: DecisionData) {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return {
    success: true,
    data: {
      id: `personal-${roundId}`,
      roundId,
      userId: 'user-1',
      teamId: 'team-1',
      type: 'personal' as const,
      status: 'saved' as const,
      data,
      createdAt: '2025-11-07T10:00:00Z',
      updatedAt: new Date().toISOString()
    }
  };
}

async function mockCopyPersonalToTeam(roundId: string, decisionData: DecisionData) {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    success: true,
    data: {
      teamDecision: {
        id: `team-${roundId}`,
        roundId,
        userId: 'user-1',
        teamId: 'team-1',
        type: 'team' as const,
        status: 'saved' as const,
        data: decisionData,
        createdAt: '2025-11-07T09:00:00Z',
        updatedAt: new Date().toISOString()
      },
      operationLog: {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        operator: '浓墨',
        operatorId: 'user-1',
        type: 'copy_personal_to_team' as const,
        content: '复制个人决策到团队决策区',
        backupLink: `/api/backup/team-decision-backup-${Date.now()}`
      }
    }
  };
}

async function mockImportDecision(roundId: string, sourceDecisionId: string) {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  // Mock decision data based on source
  const mockData: DecisionData = {
    demand: {
      lastRoundTotalDemand: 1200,
      marketGrowthRate: 6.0,
      marketShares: []
    },
    production: {
      productionPlans: [],
      factoryInvestments: [],
      inventoryPlans: [],
      outsourcing: []
    },
    finance: {
      longTermDebt: { changeAmount: 0, interestRate: 5.5 },
      equity: { issueShares: 0, buybackShares: 0, issuePrice: 16.0, buybackPrice: 16.2 },
      dividend: { dividendPerShare: 1.5 },
      internationalFunds: []
    }
  };
  
  return {
    success: true,
    data: {
      personalDecision: {
        id: `personal-${roundId}`,
        roundId,
        userId: 'user-1',
        teamId: 'team-1',
        type: 'personal' as const,
        status: 'draft' as const,
        data: mockData,
        createdAt: '2025-11-07T10:00:00Z',
        updatedAt: new Date().toISOString()
      },
      operationLog: {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        operator: '浓墨',
        operatorId: 'user-1',
        type: 'import_decision' as const,
        content: `导入决策数据（来源：${sourceDecisionId}）`,
      }
    }
  };
}

async function mockSubmitTeamDecision(roundId: string) {
  await new Promise(resolve => setTimeout(resolve, 1200));
  
  return {
    success: true,
    data: {
      teamDecision: {
        id: `team-${roundId}`,
        roundId,
        userId: 'user-1',
        teamId: 'team-1',
        type: 'team' as const,
        status: 'submitted' as const,
        data: {} as DecisionData, // Current team decision data
        createdAt: '2025-11-07T09:00:00Z',
        updatedAt: new Date().toISOString()
      },
      operationLog: {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        operator: '浓墨',
        operatorId: 'user-1',
        type: 'submit_team_decision' as const,
        content: '提交团队决策',
      }
    }
  };
}