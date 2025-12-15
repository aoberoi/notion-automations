import { Client } from '@notionhq/client';
import { requireEnv, setupEnv} from "@cross/env";


await setupEnv({ dotEnv: { enabled: true } });

const notion = new Client({
  auth: requireEnv('NOTION_TOKEN'),
});


// Idea: Figure out if a page in a database has never been updated, given that it was created with
// a recurring page template.
// First, inspect a page that was never edited and one that was, looking for differences

const hasBeenEditedPageId = requireEnv('EDITED_PAGE_ID');
const neverEditedPageId = requireEnv('NEVER_EDITED_PAGE_ID');

const hasBeenEditedPageProperties = await notion.pages.retrieve({
  page_id: hasBeenEditedPageId,
});
console.log(hasBeenEditedPageProperties);

const neverBeenEditedPageProperties = await notion.pages.retrieve({
  page_id: neverEditedPageId,
});
console.log(neverBeenEditedPageProperties);


// Okay, two things I've noticed. The `created_time` and `last_edited_time` are equal, when the page
// was never edited. Also, the `last_edited_by.id` = "00000000-0000-0000-0000-000000000003". This
// looks like a user ID generated for the recurring page template. The edited page has a more unique
// looking user ID.


