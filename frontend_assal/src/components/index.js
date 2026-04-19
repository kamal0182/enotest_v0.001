// ─── Barrel export — Atomic Design System ───────────────────────────────────────
// Import from here:
//   import { Button, Badge, ModalForm } from '@/components' 
//   or import { Button } from '../../components'

// Atoms
export { default as Badge            } from './atoms/Badge.jsx'
export { default as Button           } from './atoms/Button.jsx'
export { default as PdfLink          } from './atoms/PdfLink.jsx'
export { default as UserAvatar       } from './atoms/UserAvatar.jsx'
export { default as Select           } from './atoms/Select.jsx'
export { default as SectionDivider   } from './atoms/SectionDivider.jsx'
export { default as PageHeader       } from './atoms/PageHeader.jsx'

// Molecules
export { default as AlertMessage     } from './molecules/AlertMessage.jsx'
export { default as EmptyState       } from './molecules/EmptyState.jsx'
export { default as FormGroup        } from './molecules/FormGroup.jsx'
export { default as FormRow          } from './molecules/FormRow.jsx'
export { default as LoginInput       } from './molecules/LoginInput.jsx'
export { default as StatutSelect     } from './molecules/StatutSelect.jsx'
export { default as NewRequestButton } from './molecules/NewRequestButton.jsx'
export { default as KpiCard          } from './molecules/KpiCard.jsx'

// Organisms
export { default as AppHeader        } from './organisms/AppHeader.jsx'
export { default as Sidebar          } from './organisms/Sidebar.jsx'
export { default as ModalForm        } from './organisms/ModalForm.jsx'
export { default as UserIdentityFields } from './organisms/UserIdentityFields.jsx'
export { default as KpiGrid          } from './organisms/KpiGrid.jsx'
export { default as TableCard        } from './organisms/TableCard.jsx'
export { default as CommentCell      } from './organisms/CommentCell.jsx'
export { default as DataTable        } from './organisms/DataTable.jsx'

// Templates
export { default as AppLayout           } from './templates/AppLayout.jsx'
export { default as RequestPageTemplate } from './templates/RequestPageTemplate.jsx'
