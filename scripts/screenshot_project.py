from playwright.sync_api import sync_playwright
import os
import time

OUTPUT_DIR = r"c:\Users\PengJiaJun\Desktop\美术史作业\screenshots"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Themes based on the sidebar - mapping display text to screenshot filename
THEMES = [
    ("小宠物", "theme_pet"),
    ("妈妈做的饭菜", "theme_food"),
    ("我的书桌", "theme_desk"),
    ("大家庭合影", "theme_family"),
    ("圈椅与坐姿", "theme_chair"),
    ("笔墨纸砚", "theme_ink"),
    ("茶具与茶时间", "theme_tea"),
    ("花卉与室内自然", "theme_flower"),
]

def take_screenshots():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            locale="zh-CN"
        )
        page = context.new_page()
        
        # Load the page
        page.goto("http://localhost:3456", wait_until="networkidle")
        time.sleep(2)
        
        # Screenshot 1: Main page with sidebar visible
        page.screenshot(path=os.path.join(OUTPUT_DIR, "01_main_page.png"), full_page=False)
        print("Captured: 01_main_page.png")
        
        # Click each theme and screenshot
        for idx, (theme_name, filename) in enumerate(THEMES, start=2):
            try:
                # Find and click the theme button in sidebar
                # The theme text is displayed in the sidebar
                button = page.locator("text=" + theme_name).first
                if button.is_visible():
                    button.click()
                    time.sleep(2)  # Wait for animations
                    
                    # Try to click the node marker on the map if it exists
                    try:
                        markers = page.locator("[class*='node'], [class*='marker'], button").all()
                        for marker in markers:
                            if marker.is_visible():
                                # Check if it looks like a node marker
                                box = marker.bounding_box()
                                if box and box['width'] < 100 and box['height'] < 100:
                                    marker.click()
                                    time.sleep(1.5)
                                    break
                    except Exception as e:
                        print(f"  No marker clickable for {theme_name}: {e}")
                    
                    page.screenshot(path=os.path.join(OUTPUT_DIR, f"{idx:02d}_{filename}.png"), full_page=False)
                    print(f"Captured: {idx:02d}_{filename}.png")
                else:
                    print(f"Theme button not visible: {theme_name}")
            except Exception as e:
                print(f"Error capturing {theme_name}: {e}")
        
        browser.close()

if __name__ == "__main__":
    take_screenshots()
