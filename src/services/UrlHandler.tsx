import {Linking} from 'react-native';
import {Core, Fetch} from "@true/core";


const INTERVIEW_PATTERN = /^base-hiring:\/\/home\?interview=(\w+)/;
const INTERVIEW_REPLACE_PATTERN = /^base-hiring/;

interface UrlHandlerInitialDataType {
    url: string;
    user_id?: string;
}

class UrlHandler {
    url: string;
    user_id: string | undefined;

    constructor({url, user_id}: UrlHandlerInitialDataType) {
        this.url = url;
        this.user_id = user_id || undefined;
    }

    convertToBaseUrl = (url: string) => {
        try {
            return url.replace(
                new RegExp(`^https?://(\\w+).${Core.sysUrl}/?`),
                'base-$1://',
            );
        } catch (e: any) {
            console.log('Error convertToBaseUrl ', e.toString())
            return url
        }
    };

    autoOpen = async () => {
        // Why does below code looks repeat?
        // webview, then check like normal.
        let url = this.url;

        try {
            if (this.user_id) {
                // if (this.user_id != Core.currentUserId) {
                //     const account = getAccountById(this.user_id);
                //     if (!account) return;
                //     switchAccount(account.email);
                //     resetReduxData();
                //     cleanAllMessages();
                //     resetToRoot();
                //     setTimeout(() => {
                //         setNotifyUrlRedirectTemp({url: this.url, userId: account.user_id});
                //     }, 1000)
                //     return
                // }
            }

            const match = this.url.match(INTERVIEW_PATTERN);

            if (match && match[1]) {
                let url_hiring = this.url.replace(INTERVIEW_REPLACE_PATTERN, 'base-interview');
                try {
                    const canOpen = await Linking.canOpenURL(this.convertToBaseUrl(url_hiring));
                    if (canOpen) {
                        await Linking.openURL(this.convertToBaseUrl(url_hiring));
                        return;
                    }
                } catch (e) {
                    // Ignore errors
                }
            }
        } catch (error) {
            console.log('error autoOpen ', error)
        }

        try {
            const canOpen = await Linking.canOpenURL(this.convertToBaseUrl(url));
            if (canOpen) {
                await Linking.openURL(this.convertToBaseUrl(url));
                return;
            }
        } catch (e) {
            console.log('erorr open message ', e)
            // Ignore errors
        }

        url = Fetch.__getRealUrl(url);

        if (
            new RegExp(`^https?://\\w*.?${Core.sysUrl}`).test(url) &&
            !url.startsWith('https://api')
        ) {
            return this.openWebview({url});
        }

        return Linking.openURL(url);
    };

    openWebview = ({url}: { url?: string } = {}) => {
        const _url = Fetch.__getRealUrl(url || this.url);
        // openWebViewScreen({url: _url})
    };
}

const urlHandler = (data: UrlHandlerInitialDataType) => new UrlHandler(data);

export default urlHandler;
