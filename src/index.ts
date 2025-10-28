import { DocumentProxy } from "./proxy";

const document1 = new DocumentProxy("document1", 101);
const document2 = new DocumentProxy("document2", 198);

document1.showDocumentTouser(111);
document1.showDocumentTouser(101);
document1.showDocumentTouser(101);
document2.displayDocument();