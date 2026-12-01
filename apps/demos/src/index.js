import { mount } from "svelte";
import Demos from "./common/Index.svelte";

import { Willow, WillowDark } from "@svar-ui/svelte-core";
import {
	Willow as Comments_Willow,
	WillowDark as Comments_WillowDark,
} from "@svar-ui/svelte-comments";
import { WillowIcon, WillowDarkIcon } from "./common/icons/index";

mount(Demos, {
	target: document.querySelector("#wx_demo_area") || document.body,
	props: {
		publicName: "Editor",
		productTag: "editor",
		productLink: "editor",
		skins: [
			{
				id: "willow",
				label: "Willow",
				components: [Willow, Comments_Willow],
				icon: WillowIcon,
			},
			{
				id: "willow-dark",
				label: "Dark",
				components: [WillowDark, Comments_WillowDark],
				icon: WillowDarkIcon,
			},
		],
	},
});
