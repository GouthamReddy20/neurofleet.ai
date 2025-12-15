

type AlertType = 'ticket_booked' | 'ticket_cancelled' | 'new_route' | 'new_bus' | 'profile_updated' | 'password_changed';

interface AlertPayload {
    type: AlertType;
    message: string;
}

export const addAlert = (userId: string, payload: AlertPayload) => {
    if (typeof window === 'undefined' || !window.localStorage || !userId) {
        return;
    }
    
    try {
        const newAlert = {
            ...payload,
            id: `alert-${Date.now()}`,
            timestamp: new Date().toISOString(),
            isRead: false,
        };
        
        const storageKey = `fleetwise-alerts-${userId}`;
        const existingAlerts = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const updatedAlerts = [newAlert, ...existingAlerts];
        
        if (updatedAlerts.length > 50) {
            updatedAlerts.length = 50;
        }

        localStorage.setItem(storageKey, JSON.stringify(updatedAlerts));

    } catch (error) {
        console.error("Failed to add alert to localStorage", error);
    }
};

export const getAlerts = (userId: string) => {
    if (typeof window === 'undefined' || !window.localStorage || !userId) {
        return [];
    }
    try {
        const storageKey = `fleetwise-alerts-${userId}`;
        const storedAlerts = localStorage.getItem(storageKey);
        if (storedAlerts) {
            const parsedAlerts = JSON.parse(storedAlerts);
            parsedAlerts.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
            return parsedAlerts;
        }
        return [];
    } catch (error) {
        console.error("Failed to parse alerts from localStorage", error);
        return [];
    }
}
