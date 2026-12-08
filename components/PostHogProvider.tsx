"use client";
import { useEffect } from "react";
import posthog from "posthog-js";

// Initializes PostHog and tags every event with the recipient id from ?r=<id>
// (set by the job-apply script) so visits and resume clicks can be attributed.
export default function PostHogProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	useEffect(() => {
		const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
		if (!key || posthog.__loaded) return;

		posthog.init(key, {
			api_host:
				process.env.NEXT_PUBLIC_POSTHOG_HOST ||
				"https://us.i.posthog.com",
			person_profiles: "identified_only",
			capture_pageview: false,
		});

		const fromUrl = new URLSearchParams(window.location.search).get("r");
		if (fromUrl) sessionStorage.setItem("recipient", fromUrl);
		const recipient = sessionStorage.getItem("recipient");

		if (recipient) posthog.register({ recipient });
		posthog.capture("portfolio_visit", { recipient });
	}, []);

	return <>{children}</>;
}
