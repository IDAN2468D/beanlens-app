import * as toast from 'burnt';

/**
 * Trigger a background notification toast. 
 * The actual email is now handled by the Node.js backend.
 */
export const mailer = {
    sendWelcomeEmail: () => {
        toast.toast({
            title: 'התראת התחברות נשלחה',
            preset: 'done',
            haptic: 'success',
            duration: 2,
        });
    },

    sendScanResultEmail: () => {
        toast.toast({
            title: 'הסריקה נשמרה ונשלחה למייל!',
            preset: 'done',
            haptic: 'success',
            duration: 2,
        });
    }
};
