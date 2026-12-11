export type AppTranslation = {
    globalVariables: { productName: string };
    code: string;
    languages: { language: string; en: string; nl: string };
    common: {
        loading: string;
        error: string;
        save: string;
        cancel: string;
        edit: string;
        delete: string;
        confirmDelete: string;
        lightMode: string;
        darkMode: string;
        search: string;
        previous: string;
        next: string;
        logout: string;
        help: string;
    };
    notifications: {
        title: string;
        new: string;
        edit: string;
        deleteTitle: string;
        deleteDescription: string;
        noResults: string;
        empty: string;
        saved: string;
        deleted: string;
        columns: {
            notificationType: string;
            targetApp: string;
            startAt: string;
            endsAt: string;
            creator: string;
            text: string;
            actions: string;
        };
        form: {
            targetApp: string;
            startAt: string;
            endsAt: string;
            text: string;
            invalidPeriod: string;
            noApplications: string;
            startInPast: string;
            targetAppPlaceholder: string;
            notificationType: string;
            notificationTypes: Record<'INFO' | 'WARNING' | 'DANGER', string>;
            targetAppRequired: string;
            textRequired: string;
        };
    };
    notAllowed: {
        contactPrefix: string;
        contactSuffix: string;
        orPrefix: string;
        login: string;
        orSuffix: string;
    };
    help: {
        title: string;
        apiTitle: string;
        intro: string;
        auth: string;
        requestTitle: string;
        htmlDescription: string;
        markdownDescription: string;
        responseTitle: string;
        typeDescription: string;
        unauthorized: string;
        howTitle: string;
        howSource: string;
        howCleanup: string;
    };
    loggedOut: { title: string; description: string; login: string };
};
