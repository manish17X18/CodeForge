import { useSelector } from 'react-redux';
import { useLocation, Navigate } from 'react-router-dom'
import type { RootState } from '../store/store';
import PlayGround from './PlayGround';

type Question = {
  _id: string;
  problemNumber: number;
  title: string;
  score: number;
  description: string;
  testCases: {
    input: string;
    expectedOutput: string;
  }[];
  tags: string[];
  solution: string;
  difficuilty?: "easy" | "medium" | "hard" | null | undefined;
};


const Problem = () => {
  const { user,token } = useSelector((state: RootState) => state.auth)
  const isAuthenticated=!!user && !!token;
  const location = useLocation();
  const problemInfo: Question = location.state.state.problemInfo

  if (!problemInfo) {
    return <Navigate to="/home" replace />;
  }
  return (
    <div className="h-screen w-full overflow-hidden bg-slate-950 text-slate-100">

      <div className="flex h-full w-full">

        {/* problem area */}
        <div className="h-full w-1/2 overflow-y-auto border-r border-slate-700 bg-slate-900">

          <div className="px-8 py-8">

            {/* title */}
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-sm font-medium text-slate-400">
                  Problem {problemInfo.problemNumber}
                </span>
                <span className="text-slate-600">•</span>

                {/* Difficulty */}
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${problemInfo.difficuilty === "easy"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : problemInfo.difficuilty === "medium"
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                >
                  {problemInfo.difficuilty}
                </span>
                <span className="text-sm text-slate-400">
                  {problemInfo.score} points
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                {problemInfo.title}
              </h1>
            </div>

            {/* Description */}
            <section className="mb-8">
              <h2 className="mb-3 text-lg font-semibold text-slate-100">
                Description
              </h2>
              <p className="text-[15px] leading-7 text-slate-300">
                {problemInfo.description}
              </p>
            </section>

            {/* Test Cases */}
            <section className="mb-8">
              <h2 className="mb-4 text-lg font-semibold text-slate-100">
                Examples
              </h2>
              <div className="space-y-4">
                {problemInfo.testCases.map((testCase, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-5 shadow-sm"
                  >
                    <p className="mb-3 text-sm font-semibold text-violet-400">
                      Example {index + 1}
                    </p>
                    <div className="space-y-3">
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                          Input
                        </p>
                        <pre className="whitespace-pre-wrap rounded-lg bg-slate-900 p-3 font-mono text-sm leading-6 text-slate-300">
                          {testCase.input}
                        </pre>
                      </div>

                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                          Expected Output
                        </p>
                        <pre className="whitespace-pre-wrap rounded-lg bg-slate-900 p-3 font-mono text-sm leading-6 text-slate-300">
                          {testCase.expectedOutput}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>


            {/*tags*/}
            <section className="mb-8">
              <h2 className="mb-3 text-lg font-semibold text-slate-100">
                Topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {problemInfo.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* solution */}
            {
              isAuthenticated ? (
                <div className="mt-8 rounded-xl border border-slate-700 bg-slate-950 p-5">
                  <h2 className="mb-4 text-lg font-semibold text-slate-100">
                    Solution
                  </h2>
                  <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-5 font-mono text-sm leading-6 text-slate-300">
                    {problemInfo.solution}
                  </pre>
                </div>
              ) : (
                <div className="mt-8 rounded-xl border border-slate-700 bg-slate-950 p-5 text-center">
                  <p className="text-sm text-slate-400">
                    Login to view the solution
                  </p>
                </div>
              )
            }
          </div>
        </div>


        {/* code editor */}
        <div className="h-full w-1/2 bg-slate-950 mt-2">
            <PlayGround/>
          
        </div>
      </div>
    </div>
  )
}

export default Problem
