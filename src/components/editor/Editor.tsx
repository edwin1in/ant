import { useEffect, useRef } from "react";
import {EditorView, keymap, lineNumbers} from "@codemirror/view"
import {EditorState} from "@codemirror/state"
import {defaultKeymap} from "@codemirror/commands"
import { latex } from 'codemirror-lang-latex'

export default function Editor(){
    const editorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(!editorRef.current){
            return;
        }

        const state = EditorState.create({
            doc: '\\documentclass{article}\n\\begin{document}\nHello $x^2$\n\\end{document}',
            extensions: 
            [
                keymap.of(defaultKeymap),
                lineNumbers(),
                latex()
            ]
        });

        const view = new EditorView({
            state: state,   
            parent: editorRef.current!
        })
        return () => view.destroy();

    },[]);

    return <div ref={editorRef}/>
}