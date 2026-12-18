import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqAccordion({ groups }) {
  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <section key={group.title} id={group.id}>
          <h2 className="display text-[clamp(1.5rem,3vw,2rem)]">{group.title}</h2>
          <Accordion type="single" collapsible className="mt-4 border-t border-border">
            {group.items.map((item, index) => (
              <AccordionItem
                key={item.q}
                value={`${group.title}-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="py-5 text-left font-body text-[0.975rem] text-foreground/90 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pr-6 text-sm leading-[1.75] text-foreground/65">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}
    </div>
  );
}