import os
import shutil

src_root = r"d:\projects\smart-city-portal-main\smart-city-portal-main"
dest_root = r"d:\projects\smart-city-portal-main"

# Directories to create
dirs = [
    "src/app",
    "src/components/ui",
    "src/hooks",
    "src/lib"
]

for d in dirs:
    os.makedirs(os.path.join(dest_root, d), exist_ok=True)

# File mappings (src_rel_path, dest_rel_path)
ui_components = [
    "accordion.tsx", "alert-dialog.tsx", "alert.tsx", "aspect-ratio.tsx", 
    "avatar.tsx", "badge.tsx", "breadcrumb,tsx", "button-group.tsx", 
    "button.tsx", "calender.tsx", "card.tsx", "carousal.tsx", "chart.tsx", 
    "checkbox.tsx", "collapsible.tsx", "command.tsx", "context-menu.tsx", 
    "dialog.tsx", "drawer.tsx", "dropdown-menu.tsx", "field.tsx", "form.tsx", 
    "hover-card.tsx", "input-otp.tsx", "input.tsx", "kbd.tsx", "label.tsx", 
    "menubar.tsx", "navigation-menu.tsx", "pagination.tsx", "popover.tsx", 
    "progress.tsx", "radio-group.tsx", "resizable.tsx", "scroll-area.tsx", 
    "select.tsx", "seperator.tsx", "sheet.tsx", "skeleton.tsx", "slider.tsx", 
    "sooner.tsx", "switch.tsx", "table.tsx", "tabs.tsx", "textarea.tsx", 
    "toast.tsx", "toaster.tsx", "toggle-group.tsx", "toggle.tsx", "tooltip.tsx"
]

feature_components = [
    "header.tsx", "footer.tsx", "hero-section,tsx", "service-grid.tsx", 
    "live-city-stats.tsx", "tourism-highlights.tsx", "emergency-banner.tsx", 
    "authority-dashboard.tsx", "citizen-dashboard.tsx", "tourist-guide.tsx", 
    "report-issue-form.tsx", "empty.tsx", "into-group.tsx", "item.tsx", 
    "sidebar.tsx"
]

app_files = ["layout.tsx", "page.tsx", "globals.css"]
hook_files = ["use-mobile.ts", "use-mobile.tsx", "use-toasts.ts"]
lib_files = ["utils.ts"]
root_files = [
    "package.json", "tsconfig.json", "postcss.config.mjs", 
    "next.config.mjs", ".gitignore", "components.json", "pnpm-lock.yaml"
]

def clean_name(name):
    return name.replace(",", ".").replace(" 4", "").replace("seperator", "separator").replace("calender", "calendar").replace("carousal", "carousel").replace("sooner", "sonner").replace("into-group", "intro-group")

# Move UI components
for f in ui_components:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, "src/components/ui", clean_name(f))
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

# Move feature components
for f in feature_components:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, "src/components", clean_name(f))
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

# Move app files
for f in app_files:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, "src/app", f)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

# Move hooks
for f in hook_files:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, "src/hooks", f)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

# Move libs
for f in lib_files:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, "src/lib", f)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

# Move root files
for f in root_files:
    src = os.path.join(src_root, f)
    dest = os.path.join(dest_root, f)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {f} to {dest}")

print("Migration complete.")
