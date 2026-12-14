# Slab Heat Lab

Explore a uniformly heated slab with both faces held at the same temperature. Adjust the thickness, conductivity, heat generation rate and surface temperature to see the steady temperature profile.

[Download the lab](https://github.com/Sylvie106/slab-heat-lab/archive/refs/heads/main.zip), unzip it and open [index.html](index.html) in your browser. It runs offline.

## Double the thickness

Keep conductivity at 10 W/(m·K), volumetric heat generation at 8 MW/m³ and surface temperature at 20 °C.

| Total thickness | Center temperature | Center rise | Outward heat flux per face |
| ---: | ---: | ---: | ---: |
| 5 mm | 22.5 °C | 2.5 K | 20,000 W/m² |
| 10 mm | 30 °C | 10 K | 40,000 W/m² |
| 20 mm | 60 °C | 40 K | 80,000 W/m² |

Doubling the thickness quadruples the center rise at a fixed volumetric heating rate. The vertical axis rescales automatically, so compare the readings below the chart as well as the curve.

## Model

Let $L$ be half the thickness in meters and $x$ the signed position relative to the center. Both faces have temperature $T_s$. Conductivity $k$ and volumetric heat generation $Q$ are constant.

$$
T(x) = T_s + \frac{Q}{2k}(L^2-x^2), \qquad -L \le x \le L
$$

Each face releases $QL$ watts per square meter. The sum equals the heat generated across the full thickness per unit area. This one-dimensional teaching model excludes edge losses, time dependence and contact resistance.

## Export and test

**Export CSV** writes 101 rows, including both surfaces and the center. The first column gives position in millimeters. The other three give temperature in °C at 0.5, 1 and 1.5 times the chosen heating rate. The filename records the four slider values in display units.

Run `node tests/check.mjs` with Node.js 18 or newer to check boundary conditions, scaling laws, flux and all three profiles.

[MIT license](LICENSE)
