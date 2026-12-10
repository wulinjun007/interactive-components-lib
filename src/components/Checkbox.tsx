import { useState } from 'react';

export function Checkbox() {
  const [checked, setChecked] = useState(false);
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="h-4 w-4 rounded border-gray-300 text-[var(--brand)] focus:ring-[var(--brand)]"
      />
      <span>示例复选框</span>
    </label>
  );
}
// TODO: 根据 Figma 补充自定义样式、indeterminate 状态、禁用状态
