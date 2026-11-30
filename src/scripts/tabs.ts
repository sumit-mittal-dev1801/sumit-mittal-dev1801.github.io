// Accessible tabs: click or arrow keys switch the selected tab and show its panel.
const STEP_BY_KEY: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

function initTabGroup(group: HTMLElement) {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-tab]'));
  const panels = Array.from(group.querySelectorAll<HTMLElement>('[data-tab-panel]'));

  function selectTab(selected: HTMLButtonElement, { moveFocus }: { moveFocus: boolean }) {
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== selected.getAttribute('aria-controls');
    });
    if (moveFocus) selected.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab, { moveFocus: false }));
    tab.addEventListener('keydown', (event) => {
      const step = STEP_BY_KEY[event.key];
      let target: HTMLButtonElement | undefined;
      if (step) target = tabs[(index + step + tabs.length) % tabs.length];
      if (event.key === 'Home') target = tabs[0];
      if (event.key === 'End') target = tabs[tabs.length - 1];
      if (!target) return;
      // Arrow keys move between movies here, not between carousel cards.
      event.preventDefault();
      event.stopPropagation();
      selectTab(target, { moveFocus: true });
    });
  });
}

export function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(initTabGroup);
}
