export function findDiscount(total: number): number {
    if (total > 10) {
        return 0.1;
    }
    return 0;
}
