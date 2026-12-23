import math
import numpy as np

import matplotlib.pyplot as plt
from matplotlib.ticker import MultipleLocator, FuncFormatter

BETA = 35 * (math.pi / 180)

def velocity_shift_factor(beta, phi):
    cos_beta = math.cos(beta)
    sin_beta = math.sin(beta)
    cos_phi = math.cos(phi)

    return ( cos_beta ) / ( 1 - sin_beta*sin_beta * cos_phi*cos_phi)

x = np.arange(0, 2*math.pi, 0.01)
y = np.array([velocity_shift_factor(BETA, x) for x in x])

fig, ax = plt.subplots()

ax.plot(x, np.full(x.size, 1), label="Input rotational velocity")
ax.plot(x, y, label="Output rotational velocity", color="r")

ax.xaxis.set_major_locator(MultipleLocator(math.pi / 2))

def pi_formatter(val, pos):
    n = int(np.round(2 * val / np.pi))
    if n == 0:
        return "0"
    sign = "-" if n < 0 else ""
    n = abs(n)
    if n == 1:
        return rf"${sign}\frac{{1}}{{2}}\pi$"
    elif n == 2:
        return rf"${sign}\pi$"
    elif n % 2 == 1:
        return rf"${sign}\frac{{{n}}}{{2}}\pi$"
    else:
        return rf"${sign}{n // 2}\pi$"

ax.xaxis.set_major_formatter(FuncFormatter(pi_formatter))
# plt.grid(True)

plt.title(r"U-Joint Non-Constant Velocity ($\beta = 35^\circ$)")
plt.xlabel("Phase (radians)")
plt.ylabel("% of input velocity")
plt.legend()
plt.show()