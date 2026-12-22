import type { NormalTask } from '../types/game';

export const NORMAL_TASKS: NormalTask[] = [
  {
    id: 'task_biometric_sheet',
    title: 'Update Biometric Sheet',
    description: 'Reconcile 42 late-punch excuses in Excel before HR notices.',
    xpReward: 15,
    sanityCost: 5,
    walletDelta: 0,
  },
  {
    id: 'task_pls_find_attached',
    title: 'Send "Pls Find Attached"',
    description: 'Forward the same PDF 6 times with "Gentle Reminder" in the subject.',
    xpReward: 18,
    sanityCost: 6,
    walletDelta: 0,
  },
  {
    id: 'task_photocopy_tender',
    title: 'Photocopy Tender Docs',
    description: 'Stand by the jammed Ricoh copier for 300 pages of spiral binding.',
    xpReward: 22,
    sanityCost: 9,
    walletDelta: 0,
  },
  {
    id: 'task_singara_cha',
    title: 'Fetch Singara & Cha',
    description: 'Run to the downstairs tong for Kamrul Sir’s 4 PM snack break.',
    xpReward: 12,
    sanityCost: 4,
    walletDelta: -50,
  },
  {
    id: 'task_overtime_voucher',
    title: 'Claim Conveyance Bill',
    description: 'Submit rickshaw + Pathao vouchers for last month’s late nights.',
    xpReward: 10,
    sanityCost: 5,
    walletDelta: 350,
  },
];
