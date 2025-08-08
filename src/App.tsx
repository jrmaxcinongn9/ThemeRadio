import React, { useState } from 'react';
import { ThemeRadio as ThemeRadioBase } from './ThemeRadio/ThemeRadio';
import { TLabel } from './ThemeRadio/Label';
import { Radio } from './ThemeRadio/Radio';
import { TRadioChecked } from './ThemeRadio/RadioChecked';
import { TRadioUnCheck } from './ThemeRadio/RadioUnCheck';
import { TRadioDisable } from './ThemeRadio/RadioDisable';

// Extend the ThemeRadio type to include static properties
type ThemeRadioType = typeof ThemeRadioBase & {
  Label: typeof TLabel;
  Radio: typeof Radio;
  RadioChecked: typeof TRadioChecked;
  RadioUnCheck: typeof TRadioUnCheck;
  RadioDisable: typeof TRadioDisable;
};

const ThemeRadio = ThemeRadioBase as ThemeRadioType;

ThemeRadio.Label = TLabel;
ThemeRadio.Radio = Radio;
ThemeRadio.RadioChecked = TRadioChecked;
ThemeRadio.RadioUnCheck = TRadioUnCheck;
ThemeRadio.RadioDisable = TRadioDisable;

export default function App() {
  const [selected, setSelected] = useState<string | null>(null);
  const [numberSelected, setNumberSelected] = useState<number | null>(null);
  const [sizeSelected, setSizeSelected] = useState<"small" | "medium" | "large" | null>(null);
  const [singleToggle1, setSingleToggle1] = useState<boolean>(false);
  const [singleToggle2, setSingleToggle2] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-blue-800 mb-2">ThemeRadio Component Demo</h1>
          <p className="text-gray-600">แสดงตัวอย่างการใช้งาน ThemeRadio ในรูปแบบต่างๆ</p>
        </div>

        {/* Radio Group Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Example 1: String Radio Group */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-blue-700">🎨 เลือกธีม (String Values)</h2>
            <ThemeRadio<string> onChange={setSelected}>
              <ThemeRadio.Label>เลือกธีมที่ชอบ</ThemeRadio.Label>
              <div className="space-y-3 mt-4">
                <ThemeRadio.Radio
                  value="dark"
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
                  inputClassName="accent-gray-700 w-5 h-5"
                >
                  <span className="text-gray-700 font-medium">🌙 Dark Theme</span>
                  <ThemeRadio.RadioChecked>✓ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>○ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value="light"
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-yellow-200 hover:bg-yellow-50 transition cursor-pointer"
                  inputClassName="accent-yellow-500 w-5 h-5"
                >
                  <span className="text-yellow-700 font-medium">☀️ Light Theme</span>
                  <ThemeRadio.RadioChecked>✓ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>○ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value="auto"
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-purple-200 hover:bg-purple-50 transition cursor-pointer"
                  inputClassName="accent-purple-500 w-5 h-5"
                >
                  <span className="text-purple-700 font-medium">🔄 Auto Theme</span>
                  <ThemeRadio.RadioChecked>✓ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>○ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                  <ThemeRadio.RadioDisable>❌ ปิดใช้งาน</ThemeRadio.RadioDisable>
                </ThemeRadio.Radio>
              </div>
            </ThemeRadio>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>เลือก:</strong> {selected || 'ยังไม่ได้เลือก'}
              </p>
            </div>
          </div>

          {/* Example 2: Number Radio Group */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">🔢 เลือกตัวเลข (Number Values)</h2>
            <ThemeRadio<number> onChange={setNumberSelected}>
              <ThemeRadio.Label>เลือกระดับความยาก</ThemeRadio.Label>
              <div className="space-y-3 mt-4">
                <ThemeRadio.Radio
                  value={1}
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-green-200 hover:bg-green-50 transition cursor-pointer"
                  inputClassName="accent-green-500 w-5 h-5"
                >
                  <span className="text-green-700 font-medium">🟢 ง่าย (Level 1)</span>
                  <ThemeRadio.RadioChecked>✅ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>⭕ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value={2}
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-orange-200 hover:bg-orange-50 transition cursor-pointer"
                  inputClassName="accent-orange-500 w-5 h-5"
                >
                  <span className="text-orange-700 font-medium">🟡 ปานกลาง (Level 2)</span>
                  <ThemeRadio.RadioChecked>✅ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>⭕ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value={3}
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-red-200 hover:bg-red-50 transition cursor-pointer"
                  inputClassName="accent-red-500 w-5 h-5"
                >
                  <span className="text-red-700 font-medium">🔴 ยาก (Level 3)</span>
                  <ThemeRadio.RadioChecked>✅ เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>⭕ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
              </div>
            </ThemeRadio>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>ระดับ:</strong> {numberSelected ? `Level ${numberSelected}` : 'ยังไม่ได้เลือก'}
              </p>
            </div>
          </div>

          {/* Example 3: Union Type Radio Group */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">📏 เลือกขนาด (Union Types)</h2>
            <ThemeRadio<"small" | "medium" | "large"> onChange={setSizeSelected}>
              <ThemeRadio.Label>เลือกขนาดที่ต้องการ</ThemeRadio.Label>
              <div className="space-y-3 mt-4">
                <ThemeRadio.Radio
                  value="small"
                  wrapperClassName="flex items-center gap-3 p-2 rounded-lg border border-pink-200 hover:bg-pink-50 transition cursor-pointer"
                  inputClassName="accent-pink-500 w-4 h-4"
                >
                  <span className="text-pink-700 font-medium text-sm">📱 Small</span>
                  <ThemeRadio.RadioChecked>🔸 เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>◻️ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value="medium"
                  wrapperClassName="flex items-center gap-3 p-3 rounded-lg border border-blue-200 hover:bg-blue-50 transition cursor-pointer"
                  inputClassName="accent-blue-500 w-5 h-5"
                >
                  <span className="text-blue-700 font-medium">💻 Medium</span>
                  <ThemeRadio.RadioChecked>🔹 เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>◻️ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
                <ThemeRadio.Radio
                  value="large"
                  wrapperClassName="flex items-center gap-3 p-4 rounded-lg border border-indigo-200 hover:bg-indigo-50 transition cursor-pointer"
                  inputClassName="accent-indigo-500 w-6 h-6"
                >
                  <span className="text-indigo-700 font-medium text-lg">🖥️ Large</span>
                  <ThemeRadio.RadioChecked>🔷 เลือกแล้ว</ThemeRadio.RadioChecked>
                  <ThemeRadio.RadioUnCheck>◻️ ยังไม่เลือก</ThemeRadio.RadioUnCheck>
                </ThemeRadio.Radio>
              </div>
            </ThemeRadio>
            <div className="mt-4 p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-800">
                <strong>ขนาด:</strong> {sizeSelected || 'ยังไม่ได้เลือก'}
              </p>
            </div>
          </div>

          {/* Example 4: Default UI Radio Group */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">⚡ Default UI (ไม่มี Custom Slots)</h2>
            <ThemeRadio<string> onChange={() => {}}>
              <ThemeRadio.Label>Radio แบบ Default UI</ThemeRadio.Label>
              <div className="space-y-3 mt-4">
                <ThemeRadio.Radio value="option1" />
                <ThemeRadio.Radio value="option2" />
                <ThemeRadio.Radio value="option3" disabled />
              </div>
            </ThemeRadio>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                * ใช้ Default UI เมื่อไม่มี Custom Slot Components
              </p>
            </div>
          </div>
        </div>

        {/* Single Radio Examples */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-6 text-teal-700">🔘 Single Radio (Checkbox Behavior)</h2>
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Single Radio 1: Default UI */}
            <div>
              <ThemeRadio<boolean> onChange={(value) => setSingleToggle1(!!value)}>
                <ThemeRadio.Label>📧 รับการแจ้งเตือนทาง Email</ThemeRadio.Label>
                <div className="mt-3">
                  <ThemeRadio.Radio 
                    value={true}
                    wrapperClassName="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-50"
                  />
                </div>
              </ThemeRadio>
              <p className="text-sm text-gray-600 mt-2">
                สถานะ: {singleToggle1 ? '✅ เปิดใช้งาน' : '❌ ปิดใช้งาน'}
              </p>
            </div>

            {/* Single Radio 2: Custom Slots */}
            <div>
              <ThemeRadio<boolean> onChange={(value) => setSingleToggle2(!!value)}>
                <ThemeRadio.Label>🔔 การแจ้งเตือนแบบ Push</ThemeRadio.Label>
                <div className="mt-3">
                  <ThemeRadio.Radio 
                    value={true}
                    wrapperClassName="flex items-center gap-2 p-3 rounded-lg border border-teal-200 hover:bg-teal-50 cursor-pointer transition"
                  >
                    <ThemeRadio.RadioChecked>
                      <div className="flex items-center gap-2 text-teal-700">
                        <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white text-sm">✓</span>
                        <span className="font-medium">เปิดการแจ้งเตือน</span>
                      </div>
                    </ThemeRadio.RadioChecked>
                    <ThemeRadio.RadioUnCheck>
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="w-6 h-6 border-2 border-gray-300 rounded-full"></span>
                        <span>ปิดการแจ้งเตือน</span>
                      </div>
                    </ThemeRadio.RadioUnCheck>
                    <ThemeRadio.RadioDisable>
                      <div className="flex items-center gap-2 text-gray-400">
                        <span className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm">×</span>
                        <span>ไม่สามารถใช้งานได้</span>
                      </div>
                    </ThemeRadio.RadioDisable>
                  </ThemeRadio.Radio>
                </div>
              </ThemeRadio>
              <p className="text-sm text-gray-600 mt-2">
                สถานะ: {singleToggle2 ? '🔔 เปิดใช้งาน' : '🔕 ปิดใช้งาน'}
              </p>
            </div>
          </div>
        </div>

        {/* Summary Status */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">📊 สรุปสถานะการเลือก</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/20 rounded-lg p-4">
              <h3 className="font-medium mb-2">🎨 ธีม</h3>
              <p className="text-lg">{selected || 'ไม่ได้เลือก'}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <h3 className="font-medium mb-2">🔢 ระดับ</h3>
              <p className="text-lg">{numberSelected ? `Level ${numberSelected}` : 'ไม่ได้เลือก'}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <h3 className="font-medium mb-2">📏 ขนาด</h3>
              <p className="text-lg">{sizeSelected || 'ไม่ได้เลือก'}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <h3 className="font-medium mb-2">🔔 การแจ้งเตือน</h3>
              <p className="text-lg">
                📧 {singleToggle1 ? 'เปิด' : 'ปิด'} | 🔔 {singleToggle2 ? 'เปิด' : 'ปิด'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600">
          <p className="text-sm">
            🚀 ThemeRadio Component - Flexible & Type-safe Radio Component Library
          </p>
          <p className="text-xs mt-1">
            รองรับ Generic Types, Controlled/Uncontrolled, Single/Group Radio, Custom Styling
          </p>
        </div>
        
        <ThemeRadio>
          <ThemeRadio.Radio value='2' ></ThemeRadio.Radio>
        </ThemeRadio>

        <ThemeRadio>
        <ThemeRadio.Radio value="b" >
          <ThemeRadio.RadioChecked>✓ B</ThemeRadio.RadioChecked>
          <ThemeRadio.RadioUnCheck>○ B</ThemeRadio.RadioUnCheck>
          <ThemeRadio.RadioDisable>❌ B</ThemeRadio.RadioDisable>
        </ThemeRadio.Radio>
      </ThemeRadio>
      </div>
    </div>
  );
}