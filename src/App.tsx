import { useState } from 'react';
import { Button } from './components/Button';
import { Switch } from './components/Switch';
import { Checkbox } from './components/Checkbox';

const components = [
  { id: 'intro', name: '介绍' },
  { id: 'button', name: 'Button 按钮' },
  { id: 'switch', name: 'Switch 开关' },
  { id: 'checkbox', name: 'Checkbox 复选框' },
  { id: 'todo', name: '待补充组件 (TODO)' },
];

export default function App() {
  const [active, setActive] = useState('intro');
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-surface text-text">
        <header className="border-b border-border px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">交互组件库</h1>
          <button onClick={() => setDark(!dark)} className="px-3 py-1 rounded-full border">
            {dark ? 'Light' : 'Dark'}
          </button>
        </header>
        <div className="flex">
          <nav className="w-64 border-r border-border p-4 space-y-1">
            {components.map(c => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`block w-full text-left px-3 py-2 rounded ${active === c.id ? 'bg-blue-100 dark:bg-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-800'}`}
              >
                {c.name}
              </button>
            ))}
          </nav>
          <main className="flex-1 p-8">
            {active === 'intro' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">介绍</h2>
                <p>基于 Figma 「交互组件」的可复用 UI 组件库，框架参考 merach-design-system-replica。</p>
                <p className="mt-4 text-amber-600">⚠️ 当前内容为启动示例。请提供 Figma 组件详情（截图、变体属性、颜色、尺寸）以完善对齐。</p>
                <ul className="mt-4 list-disc pl-5">
                  <li>Button、Switch、Checkbox 已实现基础交互状态</li>
                  <li>其他组件标注 TODO，待补充</li>
                </ul>
              </div>
            )}
            {active === 'button' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Button</h2>
                <p className="mb-4 text-sm text-text-muted">// TODO: 根据 Figma 补充具体尺寸、圆角、颜色、字体</p>
                <div className="flex gap-4 flex-wrap">
                  <Button>Default</Button>
                  <Button variant="primary">Primary</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
            )}
            {active === 'switch' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Switch</h2>
                <Switch />
              </div>
            )}
            {active === 'checkbox' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Checkbox</h2>
                <Checkbox />
              </div>
            )}
            {active === 'todo' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">待补充组件</h2>
                <p>请从 Figma 导出以下常见交互组件并告知我：</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>Radio Group</li>
                  <li>Input / TextField 状态</li>
                  <li>Select / Dropdown</li>
                  <li>Accordion / Collapse</li>
                  <li>Tabs</li>
                  <li>其他自定义交互组件</li>
                </ul>
                <p className="mt-4">或直接提供截图/描述，我可继续生成代码。</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
