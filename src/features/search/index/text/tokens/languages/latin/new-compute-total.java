package shop.orders;

public class Total {
    public double compute(double[] prices, double tax) {
        double sum = 0;
        for (int i = 0; i < prices.length; i++) {
            sum += prices[i];
        }
        return sum * (1 + tax);
    }
}
