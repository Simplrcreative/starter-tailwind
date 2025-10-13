<?php include 'header.php'; ?>

<section class="pt-12 xl:pt-20">
    <div class="container mx-auto px-10">
        <div class="flex items-center justify-between bg-black p-16">
            <div>
                <h1 class="text-4xl font-bold text-white mb-2">Contact us, don't be a doos!</h1>
                <p class="text-white text-opacity-80">Put a lekker form here if you schmaak it.</p>
            </div>
        </div>
    </div>
</section>

<section class="py-12 xl:py-20">
    <div class="container mx-auto px-10">
        <h2 class="text-2xl font-semibold text-purple-800 mb-8">"Don't grieve. Anything you lose comes round in another form."</h2>
        <div class="prose max-w-none">
            <div class="bg-purple-100 p-6 rounded-lg mb-6">
                <form action="#" method="post" class="space-y-4">
                    <div>
                        <label for="name" class="block text-sm font-medium text-purple-800 mb-1">Name</label>
                        <input type="text" id="name" name="name" required class="w-full px-3 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400">
                    </div>
                    <div>
                        <label for="email" class="block text-sm font-medium text-purple-800 mb-1">Email</label>
                        <input type="email" id="email" name="email" required class="w-full px-3 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400">
                    </div>
                    <div>
                        <label for="message" class="block text-sm font-medium text-purple-800 mb-1">Message</label>
                        <textarea id="message" name="message" rows="4" required class="w-full px-3 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"></textarea>
                    </div>
                    <button type="submit" class="bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800 transition">Send</button>
                </form>
            </div>
        </div>
    </div>
</section>

<?php include 'footer.php'; ?>