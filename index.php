<?php include 'header.php'; ?>

<section class="pt-12 xl:pt-20">
    <div class="container mx-auto px-10">
        <div class="flex items-center justify-between bg-black p-16">
            <div>
                <h1 class="text-4xl font-bold text-white mb-2">This is a section heading, don't be a doos!</h1>
                <p class="text-white text-opacity-80">This is a subtitle with lighter text</p>
            </div>
        </div>
    </div>
</section>

<section class="py-12 xl:py-20">
    <div class="container mx-auto px-10">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Life is not a matter of holding good cards, but sometimes, playing a poor hand well</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            <!-- Card 1 -->
            <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div class="p-6">
                    <h2 class="text-2xl font-semibold text-gray-800 mb-2">Card Title</h2>
                    <p class="text-gray-600">Some content goes here with a nice gray color.</p>
                    <button class="mt-4 bg-black hover:bg-blue-600 text-white px-4 py-2 rounded">
                        Learn More You Doos
                    </button>
                </div>
            </div>

            <!-- Card 2 -->
            <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div class="p-6">
                    <h2 class="text-2xl font-semibold text-gray-800 mb-2">Features</h2>
                    <ul class="space-y-2">
                        <li class="flex items-center text-gray-600">
                            <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            Feature 1
                        </li>
                        <li class="flex items-center text-gray-600">
                            <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            Feature 2
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Card 3 -->
            <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-2xl font-semibold text-gray-800">Stats</h2>
                        <span class="bg-purple-100 text-purple-800 text-sm font-medium px-2.5 py-0.5 rounded">New</span>
                    </div>
                    <div class="space-y-3">
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-purple-600 h-2.5 rounded-full" style="width: 75%"></div>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-blue-600 h-2.5 rounded-full" style="width: 45%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-12 xl:py-20 bg-purple-100">
    <div class="container px-10 mx-auto">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Use the grid  as a framework to solve problems. Doos.</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-lg shadow text-center">
                <span class="block text-4xl mb-2 text-blue-500">🌟</span>
                <h3 class="text-xl font-semibold mb-1">Grid Item 1</h3>
                <p class="text-gray-600">Description for item one.</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow text-center">
                <span class="block text-4xl mb-2 text-green-500">🚀</span>
                <h3 class="text-xl font-semibold mb-1">Grid Item 2</h3>
                <p class="text-gray-600">Description for item two.</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow text-center">
                <span class="block text-4xl mb-2 text-red-500">🔥</span>
                <h3 class="text-xl font-semibold mb-1">Grid Item 3</h3>
                <p class="text-gray-600">Description for item three.</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow text-center">
                <span class="block text-4xl mb-2 text-purple-500">💡</span>
                <h3 class="text-xl font-semibold mb-1">Grid Item 4</h3>
                <p class="text-gray-600">Description for item four.</p>
            </div>
        </div>
    </div>
</section>

<?php include 'footer.php'; ?>