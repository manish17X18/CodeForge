import Editor from '@monaco-editor/react';
import { useState, useEffect } from 'react';
import { getCode,setTestCase } from '../slices/runCode';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';

type testCases = {
  input: string,
  expectedOutput: string,
}

type playGroundProps = {
  testInput: testCases[]
}
const PlayGround = ({ testInput }: playGroundProps) => {
  const { outputs, index, status, stderr, time, memory, isRunning } = useSelector((state: RootState) => state.run)
  const initialCode = `#include <iostream>
using namespace std;

int main() {
  cout << "Hello CodeForge";
  return 0;
}`;
  const dispatch = useDispatch();
  const [code, setCode] = useState(initialCode);

  // const savedCode=localStorage.setItem("userCode",code)

  useEffect(() => {
    dispatch(getCode({
      code: initialCode,
      input: testInput,
      language: "cpp"
    }));
  }, [dispatch]);
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#1e1e1e] shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80"></span>
            </div>
            <span className="ml-2 font-mono text-xs font-medium text-slate-400">main.cpp</span>
          </div>
          <span className="rounded-md border border-slate-700/60 bg-slate-800/80 px-2 py-0.5 font-mono text-xs font-medium text-violet-400">
            C++
          </span>
        </div>

        <Editor height="65vh" defaultLanguage="cpp" theme='vs-dark' value={code}
          options={{
            wordWrap: 'on',
            minimap: { enabled: false },
            tabSize: 4,
            insertSpaces: true,
            autoIndent: 'full',
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            renderLineHighlight: "line"
          }}
          onChange={(value) => {
            const newCode = value || initialCode;
            setCode(newCode)
            dispatch(getCode({
              code: newCode,
              input: testInput,
              language: "cpp"
            }))
          }}

          defaultValue={
            `#include <bits/stdc++.h> 
              using namespace std;

            int main() {
              cout<<"Hello CodeForge";
              return 0;
            }`} />
      </div>

      {/* output dashboard */}
      <div className="mx-auto flex h-12 w-[40%] items-center justify-around overflow-x-auto rounded-full bg-slate-900/70 px-1 shadow-inner shadow-black/20 ring-1 ring-inset ring-slate-800/80 scroll-smooth [scrollbar-width:none]">
        {
          testInput.map((_, caseIndex) => {
            return (
              <button
                onClick={(event) => {
                  dispatch(setTestCase(caseIndex));
                  event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                disabled={isRunning}
                className={` h-10 w-10 shrink-0 rounded-full border text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${index === caseIndex
                  ? "border-violet-400/60 bg-violet-500/25 text-violet-200 shadow-[0_0_14px_rgba(167,139,250,0.7)]"
                  : "border-transparent bg-transparent text-slate-400 hover:border-slate-700 hover:bg-slate-800/80 hover:text-slate-200"
                  }
                ${isRunning ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {caseIndex + 1}
              </button>
            )
          })
        }
      </div>

      <div>
        <div>
          <div className="space-y-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 shadow-lg backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">Execution Dashboard</span>
              </div>
            </div>



            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner transition-colors hover:border-violet-500/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Status <span className="mt-1 block text-sm font-semibold text-violet-400">{status}</span>
                </p>
              </div>

              <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner transition-colors hover:border-blue-500/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Time: <span className="mt-1 block font-mono text-sm text-blue-400">{time}</span>
                </p>
              </div>

              <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner transition-colors hover:border-violet-500/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Memory: <span className="mt-1 block font-mono text-sm text-violet-400">{memory}</span>
                </p>
              </div>
            </div>



            <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Input: <span className="mt-2 block max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-xs text-slate-200 sm:text-sm">{testInput[index ?? 0].input}</span>
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Expected Output: <span className="mt-2 block max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-xs text-slate-200 sm:text-sm">{testInput[index ?? 0].expectedOutput}</span>
              </p>
            </div>



            <div className='flex flex-col gap-y-4'>
              <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Output: <span className="mt-2 block max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-xs sm:text-sm text-slate-200">{outputs?.[index ?? 0] ?? ""}</span>
                </p>
              </div>

              <div className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Error: <span className="mt-2 block max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-xs sm:text-sm text-red-400">{`${stderr === null ? "" : stderr}`}</span>
                </p>
              </div>
            </div>



          </div>
        </div>
      </div>



    </div>
  )
}

export default PlayGround
