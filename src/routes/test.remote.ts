import { query } from "$app/server";
import { error } from "@sveltejs/kit";

export const test = query(async () => {
	error(500, "dummdidumm, please send help");
	return "success";
});
