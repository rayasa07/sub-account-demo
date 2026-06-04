import { isAddress } from "viem";
import { getConfiguredEnv, missingEnvMessage } from "../../utils/env";

export async function POST(req: Request) {
    const { to } = await req.json();
    if (!to || !isAddress(to)) {
        return new Response('Invalid `to` address provided', { status: 400 });
    }

    const faucetServiceUrl = getConfiguredEnv(process.env.NEXT_FAUCET_SERVICE_URL);
    if (!faucetServiceUrl) {
        return new Response(missingEnvMessage('NEXT_FAUCET_SERVICE_URL'), { status: 500 });
    }

    const response = await fetch(`https://${faucetServiceUrl}${to}`, {
        method: 'POST',
        body: JSON.stringify({ to }),
    });

    if (!response.ok) {
        console.error('Failed to disperse faucet', await response.json());
        return new Response('Failed to disperse faucet', { status: 500 });
    }

    const data = await response.json();
    return new Response(JSON.stringify({ hash: data }), { status: 200 });
}
