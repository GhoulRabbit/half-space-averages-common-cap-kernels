# Numerical and arithmetic checks

Run `node checks.cjs` with Node.js 24. The recorded output is in `results.json`. The program uses only the standard library.

The integer tests compare the two exponents in the sectional count at their crossover and on a dyadic grid for dimensions 2 through 200. They also check the conjugacy relation for the two endpoints.

The numerical tests use the circular cone in dimension four and the endpoint function of Section 3. Volumes are divided by pi. At height z the three-dimensional cap has volume 4z³/3 below h/2 and h²(z−h/3) above h/2. Its integral is h²/2−h³/3+h⁴/16. In the radial shell at height z the solid angle cut out by the cap gives the radial integral of 2(z−s)(h−s) for 0<s<h/4. Simpson quadrature in the radial and logarithmic height coordinates is compared to direct antiderivatives for the cap, its weighted integral and the input norm raised to the endpoint power. The entry for the weak ratio uses half the cap average and the lower bound h/2 for the volume of the union divided by pi.

The checks test these computations only. The operator bounds, sharp ranges and counterexamples are proved analytically in the paper.
