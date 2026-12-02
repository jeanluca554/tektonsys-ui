import { ChevronsUpDown } from "lucide-react";
import { Button } from "~/client/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/client/components/ui/collapsible";

export default function CollapsibleDemo() {
  return (
    <Collapsible className="w-[350px] space-y-2">
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">Como funciona</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="size-8">
            <ChevronsUpDown />
            <span className="sr-only">Alternar</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-(--border) px-4 py-2 text-sm">
        Conteúdo sempre visível.
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-(--border) px-4 py-2 text-sm">
          Primeiro item recolhível.
        </div>
        <div className="rounded-md border border-(--border) px-4 py-2 text-sm">
          Segundo item recolhível.
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
