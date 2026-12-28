export function findDiscount(total: number): number {
    if (total > 100) {
        return 0.1;
    }
    return 0;
}
