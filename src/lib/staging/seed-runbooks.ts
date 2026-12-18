export const SEED_RUNBOOKS: Readonly<Record<string, string>> = {
    "webhook-retry": [
        "Use this when customers report being charged twice and the card provider is retrying webhooks.",
        "- Pause automatic captures\n- Check webhook delivery retries on the provider dashboard\n- Check idempotency keys on captures in the last hour",
        "Refund every duplicate capture, then post a customer update.",
    ].join("\n\n"),
    "refund-stuck": [
        "Use this when approved refunds stay pending past one day.",
        "- Compare the settlement batch run time with the refund export\n- Count refunds pending longer than 24 hours\n- Replay the pending refund export",
        "Confirm with finance before replaying exports twice.",
    ].join("\n\n"),
    "transfer-timeout": [
        "Use this when customers are debited but transfers are not credited.",
        "- Check the gateway timeout rate\n- List transfers debited without a credit confirmation\n- Run reversals for timed-out transfers",
        "Roll back recent gateway connection changes first.",
    ].join("\n\n"),
    "chargeback-spike": [
        "Use this when duplicate subscription renewals start causing chargebacks.",
        "- Check renewal job runs since the last scheduler restart\n- Make sure the renewal job lock is held\n- Refund duplicate renewals before chargebacks land",
        "Every chargeback costs a fee on top of the refund, so act within the hour.",
    ].join("\n\n"),
};
