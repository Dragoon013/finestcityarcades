<script>
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	export let data;

	let mobileMenuOpen = false;

	async function logout() {
		const response = await fetch('/admin/logout', { method: 'POST' });
		if (response.ok) {
			goto('/admin/login');
		}
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<svelte:head>
	<title>Admin Dashboard - Finest City Arcades</title>
</svelte:head>

<div class="min-h-screen bg-gray-100">
	<!-- Navigation -->
	<nav class="bg-white shadow-sm">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex">
					<div class="flex-shrink-0 flex items-center">
						<h1 class="text-lg sm:text-xl font-bold text-gray-900">Finest City Arcades Admin</h1>
					</div>
					<!-- Desktop Navigation -->
					<div class="hidden sm:ml-6 sm:flex sm:space-x-8">
						<a
							href="/admin/dashboard"
							class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
							class:border-indigo-500={$page.url.pathname === '/admin/dashboard'}
							class:text-indigo-600={$page.url.pathname === '/admin/dashboard'}
						>
							Dashboard
						</a>
						<a
							href="/admin/dashboard/machines"
							class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
							class:border-indigo-500={$page.url.pathname.startsWith('/admin/dashboard/machines')}
							class:text-indigo-600={$page.url.pathname.startsWith('/admin/dashboard/machines')}
						>
							Machines
						</a>
						<a
							href="/admin/dashboard/locations"
							class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
							class:border-indigo-500={$page.url.pathname.startsWith('/admin/dashboard/locations')}
							class:text-indigo-600={$page.url.pathname.startsWith('/admin/dashboard/locations')}
						>
							Locations
						</a>
						<a
							href="/admin/dashboard/revenue"
							class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm"
							class:border-indigo-500={$page.url.pathname.startsWith('/admin/dashboard/revenue')}
							class:text-indigo-600={$page.url.pathname.startsWith('/admin/dashboard/revenue')}
						>
							Revenue
						</a>
					</div>
				</div>
				<div class="flex items-center">
					<!-- Desktop User Info -->
					<span class="hidden sm:block text-sm text-gray-700 mr-4">Welcome, {data.user.username}</span>
					<button
						on:click={logout}
						class="hidden sm:block bg-gray-800 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
					>
						Logout
					</button>

					<!-- Mobile menu button -->
					<div class="sm:hidden">
						<button
							on:click={toggleMobileMenu}
							class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
							aria-expanded="false"
						>
							<span class="sr-only">Open main menu</span>
							<!-- Hamburger icon -->
							<svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Mobile menu -->
		{#if mobileMenuOpen}
			<div class="sm:hidden">
				<div class="pt-2 pb-3 space-y-1">
					<a
						href="/admin/dashboard"
						on:click={closeMobileMenu}
						class="block px-3 py-2 text-base font-medium {($page.url.pathname === '/admin/dashboard') ? 'text-indigo-600 bg-indigo-50 border-r-2 border-indigo-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}"
					>
						Dashboard
					</a>
					<a
						href="/admin/dashboard/machines"
						on:click={closeMobileMenu}
						class="block px-3 py-2 text-base font-medium {($page.url.pathname.startsWith('/admin/dashboard/machines')) ? 'text-indigo-600 bg-indigo-50 border-r-2 border-indigo-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}"
					>
						Machines
					</a>
					<a
						href="/admin/dashboard/locations"
						on:click={closeMobileMenu}
						class="block px-3 py-2 text-base font-medium {($page.url.pathname.startsWith('/admin/dashboard/locations')) ? 'text-indigo-600 bg-indigo-50 border-r-2 border-indigo-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}"
					>
						Locations
					</a>
					<a
						href="/admin/dashboard/revenue"
						on:click={closeMobileMenu}
						class="block px-3 py-2 text-base font-medium {($page.url.pathname.startsWith('/admin/dashboard/revenue')) ? 'text-indigo-600 bg-indigo-50 border-r-2 border-indigo-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}"
					>
						Revenue
					</a>
				</div>
				<div class="pt-4 pb-3 border-t border-gray-200">
					<div class="px-3 py-2">
						<div class="text-sm font-medium text-gray-800">Welcome, {data.user.username}</div>
					</div>
					<div class="px-3 py-2">
						<button
							on:click={() => { closeMobileMenu(); logout(); }}
							class="block w-full text-left bg-gray-800 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
						>
							Logout
						</button>
					</div>
				</div>
			</div>
		{/if}
	</nav>

	<!-- Main content -->
	<main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
		<slot />
	</main>
</div>
