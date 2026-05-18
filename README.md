# EasyFileEncryptor

EasyFileEncryptor is designed to allow relatively tech illiterate people to participate in file encryption. Simply drag a file onto the resulting exe and the file is automagically encrypted for them.

## Usage
This project uses the Deno JavaScript runtime. The program will automatically use the first additional argument passed in as the file path, and will output the result to `<file>.gpg`

Currently, the public key is hard-coded into the program (planned to remove and replace with pubkey file reading). My public key is provided as a reference (in case anyone wants to send me anything 🙂). Replace the public key in `index.ts` with your GPG public key. Then compile to an .exe using `compile --allow-env --allow-read --allow-write --output encrypt.exe src/index.ts`. Test program functionality by launching the program with a file as your argument
