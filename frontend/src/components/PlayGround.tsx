import Editor, { DiffEditor, useMonaco, loader } from '@monaco-editor/react';
import { useState } from 'react';
const PlayGround = () => {
  const [code,setCode]=useState("");

  return (
     <Editor height="90vh" defaultLanguage="cpp" theme='vs-dark' value={code} onChange={(value)=>setCode(value||"")}
     defaultValue={`#include <bits/stdc++.h>
using namespace std;

int main() {
    cout<<"Hello CodeForge";
    return 0;
}`} />
  )
}

export default PlayGround
