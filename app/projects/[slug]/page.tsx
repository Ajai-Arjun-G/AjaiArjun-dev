type Props = {
    params: Promise<{ slug: string }>
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    return (
        <main className = "max-w-2xl mx-auto px-8 py-20">
            <h1 className = "text-3xl font-bold mb-6">
                {slug}
            </h1>
            <p className = "text-gray-600">
                Projects, comming soon.
            </p>
        </main>
    )
}