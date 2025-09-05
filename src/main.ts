import { createLinter, loadTextlintrc } from "textlint";
import { TextlintKernelDescriptor } from "@textlint/kernel";
import { moduleInterop } from "@textlint/module-interop";


const customDescriptor = new TextlintKernelDescriptor({
    rules: [
        {
            ruleId: "custom-rule",
            // @ts-ignore
            rule: moduleInterop((await import("textlint-rule-no-doubled-joshi")).default)
        }
    ],
    plugins: [],
    filterRules: []
});
const textlintrcDescriptor = await loadTextlintrc();
const linter = createLinter({
    descriptor: customDescriptor.concat(textlintrcDescriptor)
});

const text = "これはAにもBにも有効です。"

for (let i = 0; i < 5; i++) {
    const result = await linter.lintText(text, "DUMMY.txt");
    console.log(result.messages);
}


