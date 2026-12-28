pub fn total(prices: &[f64], tax: f64) -> f64 {
    let mut sum = 0.0;
    for price in prices {
        sum = sum + price;
    }
    sum * (1.0 + tax)
}
