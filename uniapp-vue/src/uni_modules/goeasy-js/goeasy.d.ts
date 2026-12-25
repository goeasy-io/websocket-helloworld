export interface GoEasyInitOptions {
    host: string;
    appkey: string;
    notification?: boolean;
}
export interface GoEasyConnectOptions {
    id?: string;
    data?: string;
    otp?: string;
}
export interface GoEasyError {
    code: string;
    message: string;
}
export type GoEasyState = "idle" | "connecting" | "connected" | "failed";
export interface GoEasyStateChangeEvent {
    previous: GoEasyState;
    current: GoEasyState;
    error?: {
        code: string;
        message: string;
    };
    attempts: number;
}
export interface GoEasy {
    init(initOptions: GoEasyInitOptions): void;
    connect(connectOptions?: GoEasyConnectOptions): Promise<void>;
    disconnect(): Promise<void>;
    get ws(): GoEasyWS;
    get notification(): GoEasyNotification;
    get state(): GoEasyState;
    onStateChange(callback: (event: GoEasyStateChangeEvent) => void): void;
    installPlus: (plus: any) => void;
}
export interface GoEasyWsPublishOptions {
    channel: string;
    content: string;
    notification?: {
        title: string;
        body: string;
        sound?: string;
        badge?: string;
        vendorOptions?: Record<string, any>;
    };
    wxmpTemplateMsg?: Record<string, any>;
    qos?: 0 | 1;
}
export interface GoEasyWsMessage {
    time: number;
    channel: string;
    content: string;
}
export interface GoEasyWsSubscribeOptions {
    channels: string[];
    onMessage: (message: GoEasyWsMessage) => void;
}
export interface GoEasyWsHistoryOptions {
    channel: string;
    start?: number;
    end?: number;
    limit?: number;
}
export interface GoEasyWsMessageHistory {
    messages: Array<GoEasyWsMessage>;
}
export interface GoEasyWS {
    publish(publishOptions: GoEasyWsPublishOptions): Promise<void>;
    subscribe(subscribeOptions: GoEasyWsSubscribeOptions): Promise<void>;
    unsubscribe(channel: string): Promise<void>;
    history(historyOptions: GoEasyWsHistoryOptions): Promise<GoEasyWsMessageHistory>;
}
export interface GoEasyNotification {
    setBadge(badge: number): Promise<void>;
    onClick(callback: (clickData: string) => void): void;
}
declare const GoEasy: GoEasy;
export default GoEasy;
