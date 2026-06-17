export function mapToDomainInfoDTO(rdapData, available) {
    const getEventDate = (action) =>
        rdapData.events?.find(
            e => e.eventAction === action
        )?.eventDate ?? null;

    return {
        domain: rdapData.ldhName?.toLowerCase(),
        available,

        registrar:
            rdapData.entities?.find(
                e => e.roles?.includes("registrar")
            )?.vcardArray?.[1]?.find(
                v => v[0] === "fn"
            )?.[3] ?? null,

        registeredAt: getEventDate("registration"),
        expiresAt: getEventDate("expiration"),
        lastUpdatedAt: getEventDate("last changed"),

        nameservers:
            rdapData.nameservers?.map(
                ns => ns.ldhName
            ) ?? [],

        statuses:
            rdapData.status ?? []
    };
}