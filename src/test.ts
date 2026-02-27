(async () => {
    let output:string = "[";
    Deno.args.forEach((e=>{
        output += `"${e}",\n`;
    }));
    output += "]";
    await Deno.writeTextFile("output.txt",output );
})();