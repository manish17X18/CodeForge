import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type testCases = {
    input: string,
    expectedOutput: string,
}


type runCodePayload = {
    code: string,
    input: testCases[],
    language: string,
}

type runCodeResponse = {
    data?: runCodePayload | null,
    status?: number | null,
    output?:string|null,
    outputs?: (string | null)[],
    stderr?: string | null,
    exitCode?: string | null,
    time?: string | null,
    memory?: number | null,
    isRunning?: boolean,
    index?: number 
}

const initialState: runCodeResponse = {
    isRunning: false,
    data: null,
    output:null,
    outputs:[],
    status: null,
    stderr: null,
    exitCode: null,
    time: null,
    memory: null,
    index: 0
}

const runCodeSlice = createSlice({
    name: "runCode",
    initialState,
    reducers: {
        getCode: (state, action: PayloadAction<runCodePayload>) => {
            state.data = action.payload
        },
        getResult: (state, action: PayloadAction<runCodeResponse>) => {
            state.output = action.payload.output,
                state.status = action.payload.status,
                state.stderr = action.payload.stderr,
                state.time = action.payload.time,
                state.memory = action.payload.memory,
                state.isRunning = action.payload.isRunning
        },
        setTestCase: (state, action: PayloadAction<number>) => {
            state.index = action.payload
        },

        setTestCaseOutput: (
            state,
            action: PayloadAction<{ index: number; output: string | null }>
        ) => {
            if (!state.outputs) {
                state.outputs = [];
            }

            state.outputs[action.payload.index] = action.payload.output;
        }

        // clearCode:(state)=>{
        //     state.data.code=null,
        //     state.error=null
        // }
    }
})

export const { getCode, getResult,setTestCase,setTestCaseOutput } = runCodeSlice.actions;
export default runCodeSlice.reducer;
// export const runState