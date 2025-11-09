import { Plugin } from "obsidian";

export default class LibreOfficePlugin extends Plugin {
    async onload() {
        console.log("Registrating LibreOffice integration plugin...");

        this.registerExtensions(
            ["odt", "ods", "odp", "doc", "docx", "xls", "xlsx", "ppt", "pptx"],
            "libreoffice"
        );
        console.log("LibreOffice file extensions registered!");
    }
    onunload() {
        console.log("Unloading LibreOffice integration plugin...");
    }
}