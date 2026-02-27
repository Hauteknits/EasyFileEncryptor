import * as openpgp from "../node_modules/openpgp/dist/openpgp.mjs";

const publicKey : string = `-----BEGIN PGP PUBLIC KEY BLOCK-----

mDMEZ6O9mhYJKwYBBAHaRw8BAQdAdzodi5DizWKveNvgvcHef5bJBpQOgNlHfs00
xy2c2Zm0JkhvbGRlbiBDbGFya2UgPGhvbGRlbmNsYXJrZUB5YWhvby5jb20+iJkE
ExYKAEEWIQR/E29nLkXY2TFIr7RURy7KrIXILwUCZ6O9mgIbAwUJEs6dlgULCQgH
AgIiAgYVCgkICwIEFgIDAQIeBwIXgAAKCRBURy7KrIXILybmAQDVv3zwIWpFovMU
t7RfcI8DwBo9h2Ffsavd+GCPMO4ZngD/elt6PELj8sp0+JU2qMFp3uOt2f7V4rhg
mJJWR5sseQy4OARno72aEgorBgEEAZdVAQUBAQdA8+1UfLfMgh3hNJLVOmD+gOUg
PaFp8rj0fbLd+fuvF1EDAQgHiH4EGBYKACYWIQR/E29nLkXY2TFIr7RURy7KrIXI
LwUCZ6O9mgIbDAUJEs6dlgAKCRBURy7KrIXIL8l7AP4y3Q5SZOq3Nq+J2BzOrDJG
LgkJdk08qU0pm1IHvSHwnAD/XkUtWrhIKLf6OWyiLdjNiVD+oRKNSkdwSPbgzTi6
Dwc=
=zoti
-----END PGP PUBLIC KEY BLOCK-----`;

(async () => {
    if(Deno.args.length === 0) {
        console.error("No arguments provided");
        Deno.exit(1);
    }
    const key:openpgp.Key = await openpgp.readKey({ armoredKey: publicKey });
    const filePath:string = Deno.args[0];
    console.log(`Recieved file: ${filePath}`);
    const input:Uint8Array = await Deno.readFile(filePath);
    console.log(key.getKeys().map(k => k.getFingerprint()));
    //const subKey:openpgp.Key = key.getKeys("4df1559239b254971bfa88b8b5a858979d6a8a4f");
    const encrypted:MaybeStream<Uint8Array> = await openpgp.encrypt({
        message: await openpgp.createMessage({binary: input, filename: filePath}),
        encryptionKeys: key,
        format: "binary"
    });
    await Deno.writeFile(filePath+".gpg", encrypted);
    console.log(`Encrypted file: ${filePath}.gpg`);
})();
