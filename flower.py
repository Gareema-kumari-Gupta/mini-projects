import pygame, math
import numpy as np

# --- Placeholders for missing definitions ---
pygame.init()
WIDTH, HEIGHT = 800, 600
screen = pygame.display.set_mode((WIDTH, HEIGHT))

PINK = (255, 105, 180)
GREY = (128, 128, 128)
t = 0
dt = 0.1

def ease(x): return x
def smooth(x, target): return x
class PetalsClass:
    def __call__(self, a, b): pass
    def fall(self, gravity): pass
petals = PetalsClass()
def mix(a, b, weight): return a

def draw(stem_data, bloom_data, wilt_data):
    # Draw Stem
    x_offsets, y_coords = stem_data
    points = []
    for x, y in zip(x_offsets, y_coords):
        # Center horizontally at 400, start near bottom at 550
        points.append((400 + int(x), 550 - int(y)))
    if len(points) > 1:
        pygame.draw.lines(screen, (0, 255, 0), False, points, 2)

# --- End Placeholders ---

life = 0.0   #0 = seed, 1 =gone


def stem(life):
    h=ease(life / 0.4) * 470
    y = np.linspace(0,h,900)
    return 14 * np.sin(y/80+t),y

def bloom(life):
    for ring in range(4):
        open=smooth(life,0.42+ring*0.04)
        petals(ring*6+5,open*1.3)

def wilt(life):
    droop=smooth(life,0.75)
    colour=mix(PINK,GREY,droop)
    petals.fall(gravity=9.8*droop)

pygame.display.set_caption("life of a flower")
clock = pygame.time.Clock()

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    t += 0.05
    life += dt/29
    screen.fill((0,0,0))
    draw(stem(life),bloom(life),wilt(life))
    pygame.display.flip()
    clock.tick(60)


pygame.quit()
