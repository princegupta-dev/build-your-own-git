const path = require("path");
const fs = require("fs");
const zlib = require("zlib");

class CatFileCommand {
    constructor(flag, commitSHA) {
        this.flag = flag;
        this.commitSHA = commitSHA;
    }

    execute() {
        // Navigate to .git/objects/commitSHA[0..2]
        // Read the file .git/objects/commitSHA[0..2]/commitSHA[2..]
        // Decompress the file
        // output the content

        const flag = this.flag;
        const commitSHA = this.commitSHA;

        switch (flag) {
            case "-p": {
                const folder = commitSHA.slice(0, 2);
                const file = commitSHA.slice(2);
                const completePath = path.join(process.cwd(), ".git", "objects", folder, file);
                console.log(completePath);
                if (!fs.existsSync(completePath))
                    throw new Error(`Commit ${commitSHA} not found`);

                const fileContent = fs.readFileSync(completePath);
                const outputBuffer = zlib.inflateSync(fileContent);
                const output = outputBuffer.toString().split("\x00")[1];
                process.stdout.write(output);
            }
                break;
            default:
                throw new Error(`Unknown flag ${flag}`);
        }
    }
}

module.exports = CatFileCommand;
