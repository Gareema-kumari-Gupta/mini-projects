import math
import sys
import numpy as np
import pygame

# Initialize Pygame
pygame.init()
WIDTH, HEIGHT = 800, 900
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("The Whole Life of a Flower")
clock = pygame.time.Clock()

# Colors (RGB numpy arrays for smooth interpolation)
PINK = np.array([255, 120, 220])
CYAN = np.array([100, 240, 255])
GREY = np.array([100, 100, 120])
WHITE = (245, 250, 255)
BLACK = (0, 0, 0)

life = 0.0
dt = 0.016

def ease(x):
    x = np.clip(x, 0.0, 1.0)
    return x * x * (3.0 - 2.0 * x)

def smooth(val, threshold):
    return ease(np.maximum(0.0, (val - threshold) / (1.0 - threshold)))

def run_simulation():
    global life
    running = True
    t = 0
    
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                sys.exit()

        screen.fill(BLACK)
        t += 0.04
        
        # Advance life cycle loop (0.0 = seed/birth, 1.2 = rebirth)
        life += dt / 16.0
        if life > 1.2:
            life = 0.0

        base_x = WIDTH // 2
        base_y = HEIGHT - 150

        # 1. Stem Growth Phase
        stem_progress = ease(life / 0.4)
        h = stem_progress * 470
        y_vals = np.linspace(0, h, 300)
        x_offsets = 14 * np.sin(y_vals / 80.0 + t) * stem_progress

        for i in range(len(y_vals)):
            px = base_x + x_offsets[i]
            py = base_y - y_vals[i]
            pygame.draw.circle(screen, (50, 180, 200), (int(px), int(py)), 2)

        flower_x = base_x + x_offsets[-1]
        flower_y = base_y - h

        # 2. Bloom & Wilt Phase
        if life > 0.35:
            droop = smooth(life, 0.75)
            wilt_progress = smooth(life, 0.7)
            
            current_pink = (1 - wilt_progress) * PINK + wilt_progress * GREY
            current_cyan = (1 - wilt_progress) * CYAN + wilt_progress * GREY

            # Multiple rings of petals
            for ring in range(4):
                open_val = smooth(life, 0.42 + ring * 0.04)
                num_petals = ring * 6 + 8
                radius = open_val * (30 + ring * 14)
                
                for i in range(num_petals):
                    angle = (i / num_petals) * 2 * math.pi + (ring * 0.2)
                    px = flower_x + math.cos(angle) * radius
                    py = flower_y + math.sin(angle) * radius + (droop * droop * 120 * (1 + ring * 0.4))
                    
                    col = current_pink if i % 2 == 0 else current_cyan
                    pygame.draw.ellipse(screen, (int(col[0]), int(col[1]), int(col[2])), (px - 8, py - 12, 16, 24))

            # Center glowing core
            glow_radius = int(12 * ease((life - 0.35) / 0.2) * (1.0 - wilt_progress * 0.5))
            if glow_radius > 0:
                pygame.draw.circle(screen, WHITE, (int(flower_x), int(flower_y)), glow_radius)

        # 3. Falling Particle Debris (Wilting stage)
        if life > 0.7:
            fall_prog = (life - 0.7) / 0.5
            np.random.seed(42)
            for i in range(40):
                fx = flower_x + (np.random.rand() - 0.5) * 180 * fall_prog
                fy = flower_y + fall_prog * fall_prog * 350 + np.random.rand() * 40
                if fy < HEIGHT:
                    pygame.draw.circle(screen, (110, 110, 130), (int(fx), int(fy)), 2)

        pygame.display.flip()
        clock.tick(60)

if __name__ == "__main__":
    run_simulation()