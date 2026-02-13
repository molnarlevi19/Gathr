import {createFileRoute} from '@tanstack/react-router';
import {verifyAuthAndLoadUser} from '@/client/src/utils/utils.ts';
import {useEffect} from 'react';
import VerifyEmailButton from "@/client/src/components/verifyEmail/VerifyEmailButton.tsx";
import DownloadFinancialPdfButton from "@/client/src/components/pdf/DownloadFinancialPdfButton.tsx";
import {BROADCAST_NAME, BROADCAST_UPDATE} from "@common/constants/constants.ts";
import type {BroadcastPayload} from "@/client/src/types/BroadcastPayload.ts";

export const Route = createFileRoute('/_authenticated/profile/')({
    component: RouteComponent,
});

function RouteComponent() {
    useEffect(() => {
        const channel: BroadcastChannel = new BroadcastChannel(BROADCAST_NAME);

        channel.onmessage = async (event: MessageEvent<BroadcastPayload>): Promise<void> => {
            if (event.data.action === BROADCAST_UPDATE) {
                await verifyAuthAndLoadUser();
            }
        };

        return (): void => {
            channel.close();
        };
    }, []);

    return (
        <div>
            <VerifyEmailButton/>
            <DownloadFinancialPdfButton/>
        </div>
    );
}
