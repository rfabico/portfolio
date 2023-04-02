function ResumeItem({item}) {
    console.log(item);
    return (
        <div className="flex flex-col pb-8 text-center last:pb-0 md:text-left">
            <div className="flex flex-col pb-4">
                <h2 className="text-xl font-bold">{item.title}</h2>
                <div className="flex items-center justify-center gap-x-2 md:justify-start">
                    <span className="flex-1 text-sm font-medium italic sm:flex-none">{item.location}</span>
                    <span>•</span>
                    <span className="flex-1 text-sm sm:flex-none">{item.date[0]} - {item.date[1]}</span>
                </div>
            </div>
            {item.description.map((desc, i) => (
                <li>{desc}</li>
            ))}
        </div>
    );
}

export default ResumeItem;

//            {item.description}
