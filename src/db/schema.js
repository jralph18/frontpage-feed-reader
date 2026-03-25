"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.feedsTable = void 0;
var pg_core_1 = require("drizzle-orm/pg-core");
exports.feedsTable = (0, pg_core_1.pgTable)("feedsTable", {
    id: (0, pg_core_1.integer)().primaryKey().generatedAlwaysAsIdentity(),
    title: (0, pg_core_1.text)("title").notNull(),
    link: (0, pg_core_1.text)("link"),
    description: (0, pg_core_1.text)("description"),
    icon: (0, pg_core_1.text)("icon"),
});
