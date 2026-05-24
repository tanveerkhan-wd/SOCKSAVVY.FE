export interface ToastMessage {
  message: string;
  type: 'success' | 'danger' | 'info' | 'warning';
  duration?: number;
  icon: string;
}
