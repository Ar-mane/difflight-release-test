package shop.orders;

public class Total {
    public double compute(double[] prices, double tax) {
        double sum = 0;
        for (double price : prices) {
            sum += price;
        }
        return Math.round(sum * (1 + tax) * 100) / 100.0;
    }
}
