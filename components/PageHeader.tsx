import Image from "next/image";

type PageHeaderProps = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
};

export function PageHeader({ title, description, imageSrc, imageAlt }: PageHeaderProps) {
  return (
    <header className="relative mb-16 overflow-hidden">
      <div className="relative aspect-[21/9] min-h-[200px] w-full md:aspect-[3/1] md:min-h-[240px]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
