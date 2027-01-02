pub fn total(prices: &[f64], tax: f64) -> f64 {
    let sum: f64 = prices.iter().sum();
    sum * (1.0 + tax)
}
